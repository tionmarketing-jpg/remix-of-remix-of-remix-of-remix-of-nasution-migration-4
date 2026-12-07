// Discourages casual copying: blocks the right-click menu and the usual "view source / inspect" shortcuts.
// It cannot stop a determined visitor (anything a browser shows can be read), so nothing secret may ship to the browser.
export function isInspectShortcut(event: Pick<KeyboardEvent, "key" | "ctrlKey" | "metaKey" | "shiftKey" | "altKey">): boolean {
  const key = event.key.toLowerCase();
  if (key === "f12") return true;
  const mod = event.ctrlKey || event.metaKey;
  if (mod && key === "u") return true;
  if (mod && (event.shiftKey || event.altKey) && ["i", "j", "c"].includes(key)) return true;
  return false;
}

export function installInspectDeterrent(): () => void {
  const onContextMenu = (event: MouseEvent) => {
    // Form fields keep their menu so visitors can still paste.
    if (event.target instanceof Element && event.target.closest("input, textarea, [contenteditable='true']")) return;
    event.preventDefault();
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (isInspectShortcut(event)) event.preventDefault();
  };
  document.addEventListener("contextmenu", onContextMenu);
  document.addEventListener("keydown", onKeyDown);
  return () => {
    document.removeEventListener("contextmenu", onContextMenu);
    document.removeEventListener("keydown", onKeyDown);
  };
}
