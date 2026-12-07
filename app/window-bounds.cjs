/**
 * Resolves the initial window position, resetting to bottom-left of the primary
 * workArea if the saved coordinates are missing or fall off-screen.
 */
function resolveWindowPosition({ saved, width, height, displays = [], primaryWorkArea }) {
  const defaultPos = {
    x: Math.round(primaryWorkArea.x + 18),
    y: Math.round(primaryWorkArea.y + primaryWorkArea.height - height - 18),
  };

  if (!saved || !Number.isFinite(saved.x) || !Number.isFinite(saved.y)) {
    return defaultPos;
  }

  const x = Math.round(saved.x);
  const y = Math.round(saved.y);
  const minOverlapX = Math.min(64, width);
  const minOverlapY = Math.min(64, height);

  const visibleOnAnyDisplay = (displays || []).some(display => {
    const area = display?.workArea || display?.bounds;
    if (!area) return false;
    const overlapX = Math.min(x + width, area.x + area.width) - Math.max(x, area.x);
    const overlapY = Math.min(y + height, area.y + area.height) - Math.max(y, area.y);
    return overlapX >= minOverlapX && overlapY >= minOverlapY;
  });

  return visibleOnAnyDisplay ? { x, y } : defaultPos;
}

module.exports = { resolveWindowPosition };
