import StoreBadge from "../components/StoreBadge";

export default function Home4() {
  return (
    <section
      className="footer-cta-section"
      id="home-download-cta"
      aria-labelledby="home-download-cta-title"
    >
      <div className="footer-download-cta">
        <h2 id="home-download-cta-title">Ready for your next jar?</h2>
        <p>Download the app and compare vendors near you in seconds.</p>
        <div className="footer-download-badges">
          <StoreBadge store="play" />
          <StoreBadge store="apple" />
        </div>
      </div>
    </section>
  );
}