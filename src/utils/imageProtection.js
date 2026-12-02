// Best-effort deterrent: blocks right-click "Save image as", dragging an image out of the page,
// and the long-press save menu on phones. Screenshots and developer tools cannot be blocked.
export function enableImageProtection() {
  const isImage = (e) => e.target instanceof HTMLElement && e.target.tagName === 'IMG';
  document.addEventListener('contextmenu', (e) => isImage(e) && e.preventDefault());
  document.addEventListener('dragstart', (e) => isImage(e) && e.preventDefault());
}
