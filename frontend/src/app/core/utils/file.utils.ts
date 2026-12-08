export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read selected file.'));
    reader.readAsDataURL(file);
  });
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function isVideoMediaUrl(url?: string | null): boolean {
  if (!url) return false;
  const lower = url.trim().toLowerCase();
  if (lower.startsWith('data:video/')) return true;
  return /\.(mp4|webm|ogg|ogv|mov|m4v|avi|mkv)(\?.*)?$/i.test(lower);
}

export function openPdfResource(pdfUrl: string, title: string, download = false): void {
  if (!pdfUrl) return;

  if (!pdfUrl.startsWith('data:')) {
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    if (download) {
      link.download = sanitizePdfFilename(title);
    }
    link.click();
    return;
  }

  const parts = pdfUrl.split(',');
  if (parts.length < 2) return;
  const mimeMatch = parts[0].match(/data:([^;]+);base64/);
  const mime = mimeMatch?.[1] || 'application/pdf';
  const binary = atob(parts[1]);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }

  const blob = new Blob([bytes], { type: mime });
  const blobUrl = URL.createObjectURL(blob);

  if (download) {
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = sanitizePdfFilename(title);
    link.click();
  } else {
    window.open(blobUrl, '_blank', 'noopener,noreferrer');
  }

  setTimeout(() => URL.revokeObjectURL(blobUrl), 60_000);
}

function sanitizePdfFilename(title: string): string {
  const clean = (title || 'study-material')
    .trim()
    .replace(/[^a-zA-Z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return clean.toLowerCase().endsWith('.pdf') ? clean : `${clean || 'study-material'}.pdf`;
}
