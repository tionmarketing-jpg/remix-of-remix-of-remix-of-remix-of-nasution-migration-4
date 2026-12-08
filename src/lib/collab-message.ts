export type CollabFormValues = {
  nama: string;
  usaha: string;
  kota: string;
  kontak: string;
  /** Chosen package as shown to the visitor, e.g. "Cerita (Rp1.000.000)"; empty when none was picked. */
  paket: string;
};

export function buildCollabMessage(values: CollabFormValues): string {
  const lines = [
    "Halo Nasution Boy, saya ingin mengajukan kerja sama.",
    "",
    `Nama: ${values.nama.trim()}`,
    `Nama usaha/brand: ${values.usaha.trim()}`,
    `Kota/lokasi: ${values.kota.trim()}`,
  ];

  const paket = values.paket.trim();
  if (paket) lines.push(`Paket: ${paket}`);

  const kontak = values.kontak.trim();
  if (kontak) lines.push(`Kontak: ${kontak}`);

  lines.push("", "Terima kasih.");
  return lines.join("\n");
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Clipboard permission denied or insecure context: try the legacy path below.
  }

  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-1000px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(area);
    return copied;
  } catch {
    return false;
  }
}
