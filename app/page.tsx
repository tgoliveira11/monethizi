export default function Home() {
  return (
    <main className="parking-page">
      <div className="ambient" aria-hidden="true" />
      <div className="grid" aria-hidden="true" />
      <div className="noise" aria-hidden="true" />

      <header className="site-header">
        <div className="wordmark" aria-label="Monethizi">
          <span className="mark" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>MONETHIZI</span>
        </div>

        <div className="status" aria-label="Domain status">
          <span className="status-dot" aria-hidden="true" />
          Domain reserved
        </div>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="eyebrow">
          <span>Est. 2026</span>
          <span className="eyebrow-line" aria-hidden="true" />
          <span>Digital presence</span>
        </div>

        <h1 id="hero-title">
          Something is
          <span>taking shape.</span>
        </h1>

        <p>
          This domain is reserved.
          <br />
          Return soon.
        </p>
      </section>

      <footer className="site-footer">
        <p>MONETHIZI © 2026</p>
        <p className="coordinates">34.9011° S&nbsp;&nbsp; 56.1645° W</p>
      </footer>
    </main>
  );
}
