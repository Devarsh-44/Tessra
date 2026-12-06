/** Honesty rule §4.1: shown on every public page (rendered from the root layout). */
export function Disclaimer() {
  return (
    <p className="disclaimer" role="note">
      Tessra is a self-initiated product concept by{" "}
      <a href="https://rcintel.vercel.app">RCintel Design Studio</a>. Not a commercial
      product.
    </p>
  );
}
