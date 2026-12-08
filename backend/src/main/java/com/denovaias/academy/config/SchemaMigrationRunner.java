package com.denovaias.academy.config;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.jdbc.core.ConnectionCallback;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Locale;

/**
 * Ensures existing MySQL media columns created before entities switched to LONGTEXT
 * are upgraded automatically on startup, since Hibernate ddl-auto=update does not
 * alter existing column types (e.g., TEXT -> LONGTEXT).
 */
@Component
public class SchemaMigrationRunner implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(SchemaMigrationRunner.class);
    private static final long RECOMMENDED_MAX_PACKET_BYTES = 32L * 1024L * 1024L;

    private record ColumnUpgrade(String tableName, String columnName, String columnDefinition) {}

    private static final List<ColumnUpgrade> LONGTEXT_UPGRADES = List.of(
        new ColumnUpgrade("gallery_items", "image_url", "LONGTEXT NOT NULL"),
        new ColumnUpgrade("study_materials", "pdf_url", "LONGTEXT NOT NULL")
    );

    private final JdbcTemplate jdbcTemplate;

    public SchemaMigrationRunner(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public void run(ApplicationArguments args) {
        String dbProduct = jdbcTemplate.execute((ConnectionCallback<String>) connection ->
            connection.getMetaData().getDatabaseProductName()
        );
        if (dbProduct == null) {
            return;
        }
        String normalized = dbProduct.toLowerCase(Locale.ROOT);
        if (!normalized.contains("mysql") && !normalized.contains("mariadb")) {
            return;
        }

        for (ColumnUpgrade upgrade : LONGTEXT_UPGRADES) {
            upgradeColumnToLongtextIfNeeded(upgrade);
        }
        checkMaxAllowedPacket();
    }

    private void upgradeColumnToLongtextIfNeeded(ColumnUpgrade upgrade) {
        List<String> types = jdbcTemplate.queryForList(
            """
            SELECT LOWER(DATA_TYPE)
            FROM information_schema.COLUMNS
            WHERE TABLE_SCHEMA = DATABASE()
              AND TABLE_NAME = ?
              AND COLUMN_NAME = ?
            """,
            String.class,
            upgrade.tableName(),
            upgrade.columnName()
        );

        if (types.isEmpty()) {
            return;
        }

        String currentType = types.get(0);
        if (!"longtext".equals(currentType)) {
            String ddl = "ALTER TABLE " + upgrade.tableName()
                + " MODIFY COLUMN " + upgrade.columnName() + " " + upgrade.columnDefinition();
            jdbcTemplate.execute(ddl);
            log.info("Upgraded {}.{} column from {} to LONGTEXT", upgrade.tableName(), upgrade.columnName(), currentType);
        }
    }

    private void checkMaxAllowedPacket() {
        try {
            List<Long> values = jdbcTemplate.query(
                "SHOW VARIABLES LIKE 'max_allowed_packet'",
                (rs, rowNum) -> rs.getLong("Value")
            );
            if (!values.isEmpty() && values.get(0) < RECOMMENDED_MAX_PACKET_BYTES) {
                log.warn(
                    "MySQL max_allowed_packet is {} bytes (< 32 MB); large video uploads may require increasing max_allowed_packet.",
                    values.get(0)
                );
            }
        } catch (Exception ex) {
            log.debug("Could not inspect MySQL max_allowed_packet: {}", ex.getMessage());
        }
    }
}
