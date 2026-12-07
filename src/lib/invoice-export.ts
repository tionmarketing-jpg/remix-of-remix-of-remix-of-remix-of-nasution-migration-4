export function invoicePageSize(width: number, height: number) {
  if (width <= 0 || height <= 0) throw new Error("Ukuran invoice tidak valid");
  return { width: 210, height: (210 * height) / width };
}

export async function waitForInvoiceImages(images: HTMLImageElement[]) {
  await Promise.all(
    images.map(async (image) => {
      image.loading = "eager";
      await image.decode();
      if (image.naturalWidth === 0 || image.naturalHeight === 0) {
        throw new Error("Gambar invoice belum berhasil dimuat");
      }
    }),
  );
}

function blobToDataUrl(blob: Blob) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () =>
      typeof reader.result === "string"
        ? resolve(reader.result)
        : reject(new Error("Gambar invoice tidak valid"));
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

export async function inlineInvoiceImages(images: HTMLImageElement[]) {
  await Promise.all(
    images.map(async (image) => {
      if (image.src.startsWith("data:")) return;
      const response = await fetch(image.src);
      if (!response.ok) throw new Error("Gambar invoice tidak dapat diambil");
      const blob = await response.blob();
      if (!blob.type.startsWith("image/")) throw new Error("Gambar invoice tidak valid");
      image.src = await blobToDataUrl(blob);
      await image.decode();
    }),
  );
}

let embeddedFonts: Promise<string> | undefined;

export function drawInvoiceImages(canvas: HTMLCanvasElement, element: HTMLElement) {
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Gambar invoice tidak dapat dibuat");
  const frame = element.getBoundingClientRect();
  const scaleX = canvas.width / element.offsetWidth;
  const scaleY = canvas.height / element.offsetHeight;
  context.save();
  context.scale(scaleX, scaleY);
  for (const image of element.querySelectorAll("img")) {
    const bounds = image.getBoundingClientRect();
    const x = bounds.left - frame.left;
    const y = bounds.top - frame.top;
    context.save();
    for (let node: HTMLElement | null = image; node && node !== element; node = node.parentElement) {
      const style = getComputedStyle(node);
      if (node !== image && style.overflow !== "hidden") continue;
      const rect = node.getBoundingClientRect();
      context.beginPath();
      context.roundRect(
        rect.left - frame.left,
        rect.top - frame.top,
        rect.width,
        rect.height,
        parseFloat(style.borderTopLeftRadius) || 0,
      );
      context.clip();
    }
    const style = getComputedStyle(image);
    if (style.objectFit === "cover" || style.objectFit === "contain") {
      const scale = (style.objectFit === "cover" ? Math.max : Math.min)(
        bounds.width / image.naturalWidth,
        bounds.height / image.naturalHeight,
      );
      const width = image.naturalWidth * scale;
      const height = image.naturalHeight * scale;
      context.drawImage(
        image,
        x + (bounds.width - width) / 2,
        y + (bounds.height - height) / 2,
        width,
        height,
      );
    } else {
      context.drawImage(image, x, y, bounds.width, bounds.height);
    }
    context.restore();
  }
  context.restore();
}

function getEmbeddedFonts() {
  embeddedFonts ??= (async () => {
    const fontLinks = Array.from(
      document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]'),
    ).filter((link) => link.href.startsWith("https://fonts.googleapis.com/"));
    const sheets = await Promise.all(
      fontLinks.map(async (link) => {
        const response = await fetch(link.href);
        if (!response.ok) throw new Error("Font invoice belum tersedia");
        let css = await response.text();
        const urls = [
          ...new Set(
            Array.from(css.matchAll(/url\((https[^)]+)\)/g), (match) => match[1]).filter(
              (url): url is string => Boolean(url),
            ),
          ),
        ];
        for (const url of urls) {
          const font = await fetch(url);
          if (!font.ok) throw new Error("Font invoice belum tersedia");
          const data = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () =>
              typeof reader.result === "string"
                ? resolve(reader.result)
                : reject(new Error("Font tidak valid"));
            reader.onerror = reject;
            void font.blob().then((blob) => reader.readAsDataURL(blob), reject);
          });
          css = css.replaceAll(url, data);
        }
        return css;
      }),
    );
    return sheets.join("\n");
  })();
  return embeddedFonts;
}

export async function downloadInvoice(element: HTMLElement, format: "pdf" | "png") {
  await document.fonts.ready;
  const images = Array.from(element.querySelectorAll("img"));
  await waitForInvoiceImages(images);
  await inlineInvoiceImages(images);
  const { toCanvas } = await import("html-to-image");
  const fontEmbedCSS = await getEmbeddedFonts();
  const canvas = await toCanvas(element, {
    pixelRatio: 3,
    fontEmbedCSS,
    filter: (node) => !(node instanceof HTMLElement && node.dataset["exportExclude"] === "true"),
    backgroundColor: getComputedStyle(element).backgroundColor,
    width: element.offsetWidth,
    height: element.offsetHeight,
  });
  drawInvoiceImages(canvas, element);
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Gambar invoice tidak dapat dibuat");
  const frame = element.getBoundingClientRect();
  for (const overlay of element.querySelectorAll<HTMLElement>("[data-invoice-image-overlay]")) {
    const bounds = overlay.getBoundingClientRect();
    const layer = await toCanvas(overlay, { pixelRatio: 3, fontEmbedCSS });
    const scaleX = canvas.width / element.offsetWidth;
    const scaleY = canvas.height / element.offsetHeight;
    context.drawImage(
      layer,
      (bounds.left - frame.left) * scaleX,
      (bounds.top - frame.top) * scaleY,
      bounds.width * scaleX,
      bounds.height * scaleY,
    );
  }
  const image = canvas.toDataURL("image/png");
  if (format === "pdf") {
    const { jsPDF } = await import("jspdf");
    const bounds = invoicePageSize(element.offsetWidth, element.offsetHeight);
    const pdf = new jsPDF({
      orientation: bounds.height >= bounds.width ? "portrait" : "landscape",
      unit: "mm",
      format: [bounds.width, bounds.height],
      compress: true,
    });
    pdf.addImage(image, "PNG", 0, 0, bounds.width, bounds.height);
    pdf.save("Invoice_Nasution_Boy_3Second.pdf");
  } else {
    const link = document.createElement("a");
    link.href = image;
    link.download = "Invoice_Nasution_Boy_3Second.png";
    link.click();
  }
}