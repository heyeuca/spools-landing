// The Spools mark. public/mark.png carries only an alpha channel, so the
// mark takes the current text color and follows light and dark on its own.
export default function Mark({ className }: { className?: string }) {
  return <span aria-hidden="true" className={`mark ${className ?? ""}`} />;
}
