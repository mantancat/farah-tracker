import Script from "next/script";

export default function HomePage() {
  return (
    <>
      <div className="background-glow" aria-hidden="true" />

      <header className="hero">
        <div className="hero-top">
          <h1>FAREEZY'S TRACKER</h1>
          <div className="stats">
            <div className="stat">
              <span className="label">Completed</span>
              <span id="completedCount" className="value">0</span>
            </div>
            <div className="stat">
              <span className="label">Remaining</span>
              <span id="remainingCount" className="value">2000</span>
            </div>
            <div className="stat">
              <span className="label">Progress</span>
              <span id="progressPct" className="value">0%</span>
            </div>
          </div>
        </div>
        <p>2,000 hours. One session at a time.</p>
      </header>

      <main>
        <div id="boxGrid" className="box-grid" aria-label="2,000 hour boxes" />
      </main>

      <div id="dateModal" className="modal hidden" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <div className="modal-card">
          <h2 id="modalTitle">Log This Hour</h2>
          <p>Pick the date Farah completed this hour.</p>
          <form id="dateForm">
            <label htmlFor="hourDate">Date</label>
            <input id="hourDate" name="hourDate" type="date" required />
            <div className="modal-actions">
              <button type="button" id="cancelBtn" className="secondary">Cancel</button>
              <button type="submit" className="primary">Submit</button>
            </div>
          </form>
        </div>
      </div>

      <div id="celebrationLayer" className="celebration-layer" aria-hidden="true" />
      <canvas id="fxCanvas" className="fx-canvas" aria-hidden="true" />
      <div id="motivationBanner" className="motivation-banner hidden" role="status" />
      <div id="milestoneBanner" className="milestone-banner hidden" role="status" />
      <div id="celebrationPhotoWrap" className="celebration-photo-wrap hidden" aria-hidden="true">
        <img id="celebrationPhoto" className="celebration-photo" src="/assets/fareezy-photo.png" alt="Fareezy portrait celebration" />
        <div className="celebration-photo-caption">Future Licensed Therapist</div>
      </div>

      <Script src="/tracker.js" strategy="afterInteractive" />
    </>
  );
}
