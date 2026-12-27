import "./pixel-divider.css";

// Horizontal divider adapted from mihirshiroya/orbito.
export function PixelDivider() {
  return (
    <span className="pixel-divider" aria-hidden="true">
      <span className="pixel-divider-spark" />
    </span>
  );
}
