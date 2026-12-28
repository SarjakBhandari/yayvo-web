// app/page.tsx
"use server";

import Image from "next/image";
import Link from "next/link";

export default async function Page() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .hl-root {
          min-height: 100vh;
          display: flex; flex-direction: column;
          background: #F5F0E8;
          font-family: 'DM Sans', sans-serif;
          position: relative; overflow: hidden;
        }

        /* Blobs */
        .hl-blob {
          position: fixed; border-radius: 50%;
          filter: blur(90px); pointer-events: none; z-index: 0;
        }
        .hl-blob-1 {
          width: 600px; height: 600px;
          background: radial-gradient(circle, rgba(201,169,110,0.13) 0%, transparent 70%);
          top: -200px; left: -120px;
        }
        .hl-blob-2 {
          width: 480px; height: 480px;
          background: radial-gradient(circle, rgba(139,107,61,0.08) 0%, transparent 70%);
          bottom: -100px; right: -80px;
        }
        .hl-blob-3 {
          width: 320px; height: 320px;
          background: radial-gradient(circle, rgba(201,169,110,0.07) 0%, transparent 70%);
          top: 45%; right: 12%;
        }

        /* ── Appbar ── */
        .hl-appbar {
          position: relative; z-index: 10;
          background: rgba(250,250,248,0.85);
          border-bottom: 1px solid #E8E4DC;
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          flex-shrink: 0;
        }
        .hl-appbar-inner {
          max-width: 1200px; margin: 0 auto;
          padding: 0 40px; height: 66px;
          display: flex; align-items: center; justify-content: space-between;
        }
        .hl-brand {
          display: flex; align-items: center; gap: 10px;
          text-decoration: none;
        }
        .hl-logo-mark {
          width: 36px; height: 36px; border-radius: 11px;
          background: linear-gradient(135deg, #C9A96E 0%, #8B6B3D 100%);
          display: flex; align-items: center; justify-content: center;
          overflow: hidden; box-shadow: 0 2px 8px rgba(201,169,110,0.3);
          flex-shrink: 0;
        }
        .hl-brand-name {
          font-family: 'Playfair Display', serif;
          font-size: 20px; font-weight: 700;
          color: #1A1612; letter-spacing: -0.02em;
        }
        .hl-nav { display: flex; align-items: center; gap: 4px; }
        .hl-nav-link {
          padding: 8px 16px; border-radius: 10px;
          text-decoration: none; font-size: 13px;
          font-weight: 500; color: #7A6A52;
          transition: all 0.18s ease;
          border: 1px solid transparent;
        }
        .hl-nav-link:hover {
          background: #F0EBE1; color: #1A1612;
          border-color: #E8E4DC;
        }
        .hl-nav-link.primary {
          background: #1A1612; color: #FAFAF8;
          border-color: #1A1612;
        }
        .hl-nav-link.primary:hover {
          background: #2A2420; color: #FAFAF8;
        }

        /* ── Hero ── */
        .hl-hero {
          position: relative; z-index: 1;
          flex: 1;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          text-align: center;
          padding: 80px 32px 60px;
        }
        .hl-hero-eyebrow {
          display: inline-flex; align-items: center; gap: 8px;
          background: #F5F0E8; border: 1px solid #E8E4DC;
          border-radius: 30px; padding: 6px 16px;
          font-size: 11px; text-transform: uppercase;
          letter-spacing: 0.14em; color: #9C8E7A; font-weight: 500;
          margin-bottom: 28px;
        }
        .hl-hero-eyebrow-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: #C9A96E;
        }
        .hl-hero-h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.6rem, 7vw, 4.4rem);
          font-weight: 700; line-height: 1.1;
          letter-spacing: -0.035em; color: #1A1612;
          max-width: 820px; margin: 0 auto 20px;
        }
        .hl-hero-h1 span {
          background: linear-gradient(135deg, #C9A96E 0%, #8B6B3D 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .hl-hero-p {
          font-size: 17px; color: #5A4C38;
          max-width: 580px; margin: 0 auto 10px;
          line-height: 1.75; font-weight: 300;
        }
        .hl-hero-sub {
          font-size: 14px; color: #9C8E7A;
          max-width: 500px; margin: 0 auto;
          line-height: 1.65;
        }
        .hl-hero-sub strong { color: #7A6A52; font-weight: 600; }

        /* ── Button group ── */
        .hl-btn-group {
          margin-top: 44px;
          display: flex; gap: 10px; flex-wrap: wrap;
          justify-content: center;
        }
        .hl-btn {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 13px 24px; border-radius: 12px;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px; font-weight: 600;
          text-decoration: none; cursor: pointer;
          transition: all 0.2s ease; letter-spacing: 0.01em;
          border: none;
        }
        .hl-btn-dark {
          background: #1A1612; color: #FAFAF8;
          box-shadow: 0 4px 14px rgba(26,22,18,0.18);
        }
        .hl-btn-dark:hover {
          background: #2A2420; transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(26,22,18,0.22);
        }
        .hl-btn-gold {
          background: linear-gradient(135deg, #C9A96E 0%, #8B6B3D 100%);
          color: #FAFAF8;
          box-shadow: 0 4px 14px rgba(201,169,110,0.3);
        }
        .hl-btn-gold:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(201,169,110,0.38);
        }
        .hl-btn-outline {
          background: transparent; color: #5A4C38;
          border: 1px solid #D4C8B4;
        }
        .hl-btn-outline:hover {
          background: #F0EBE1; border-color: #C4B8A4;
          transform: translateY(-1px);
        }

        /* ── Divider ── */
        .hl-divider {
          position: relative; z-index: 1;
          max-width: 1100px; margin: 0 auto;
          padding: 0 40px;
          display: flex; align-items: center; gap: 20px;
        }
        .hl-divider-line { flex: 1; height: 1px; background: #E8E4DC; }
        .hl-divider-label {
          font-size: 11px; text-transform: uppercase;
          letter-spacing: 0.14em; color: #B8A898; font-weight: 500;
          white-space: nowrap;
        }

        /* ── Features ── */
        .hl-features {
          position: relative; z-index: 1;
          max-width: 1100px; margin: 0 auto;
          padding: 48px 40px 72px;
        }
        .hl-features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 16px;
        }
        .hl-card {
          background: #FAFAF8;
          border: 1px solid #E8E4DC;
          border-radius: 20px; padding: 32px 28px;
          display: flex; flex-direction: column; gap: 12px;
          box-shadow: 0 2px 10px rgba(26,22,18,0.04);
          transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.18s ease;
        }
        .hl-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 16px 40px rgba(26,22,18,0.09);
          border-color: #D4C8B4;
        }
        .hl-card-icon {
          width: 48px; height: 48px; border-radius: 14px;
          background: linear-gradient(135deg, #F0EBE1 0%, #E8E4DC 100%);
          display: flex; align-items: center; justify-content: center;
          font-size: 22px; flex-shrink: 0;
        }
        .hl-card-title {
          font-family: 'Playfair Display', serif;
          font-size: 18px; font-weight: 700;
          color: #1A1612; letter-spacing: -0.01em; line-height: 1.2;
        }
        .hl-card-body {
          font-size: 14px; color: #7A6A52;
          line-height: 1.7; font-weight: 300;
        }

        /* ── Footer ── */
        .hl-footer {
          position: relative; z-index: 1;
          text-align: center; padding: 20px 32px 24px;
          font-size: 12px; color: #B8A898;
          border-top: 1px solid #E8E4DC;
          background: rgba(250,250,248,0.7);
          backdrop-filter: blur(6px);
          letter-spacing: 0.03em; flex-shrink: 0;
        }
        .hl-footer-dot {
          display: inline-block; width: 3px; height: 3px;
          border-radius: 50%; background: #C9A96E;
          margin: 0 8px; vertical-align: middle;
        }

        /* ── Responsive ── */
        @media (max-width: 768px) {
          .hl-appbar-inner { padding: 0 20px; }
          .hl-hero { padding: 60px 20px 40px; }
          .hl-btn-group { flex-direction: column; align-items: center; }
          .hl-btn { width: 100%; max-width: 320px; justify-content: center; }
          .hl-features { padding: 36px 20px 56px; }
          .hl-divider { padding: 0 20px; }
        }
        @media (max-width: 480px) {
          .hl-brand-name { display: none; }
          .hl-hero-h1 { font-size: 2.4rem; }
          .hl-features-grid { grid-template-columns: 1fr; }
        }

        .hl-appbar-inner { max-width: 1280px; }
        .hl-nav-link:focus-visible,
        .hl-btn:focus-visible {
          outline: 3px solid rgba(201,169,110,0.65);
          outline-offset: 3px;
        }
        .hl-hero {
          width: 100%; max-width: 1280px; min-height: 620px;
          margin: 0 auto; padding: 70px 48px 78px;
          display: grid; grid-template-columns: minmax(0, 1.08fr) minmax(340px, 0.92fr);
          gap: 48px; align-items: center; text-align: left;
        }
        .hl-hero-copy { position: relative; z-index: 2; max-width: 620px; }
        .hl-hero-eyebrow {
          background: rgba(250,250,248,0.78);
          border-color: #E5DCCB; margin-bottom: 24px;
        }
        .hl-hero-h1 {
          max-width: 650px; margin: 0 0 22px;
          font-size: clamp(3.2rem, 6vw, 5.25rem);
          line-height: 1.02; letter-spacing: -0.045em;
        }
        .hl-hero-p { max-width: 530px; margin: 0 0 12px; font-size: 18px; }
        .hl-hero-sub { max-width: 510px; margin: 0; }
        .hl-btn-group { justify-content: flex-start; margin-top: 32px; }
        .hl-btn { min-height: 48px; }

        .hl-showcase {
          position: relative; isolation: isolate;
          min-height: 440px; display: grid; place-items: center;
        }
        .hl-showcase-glow {
          position: absolute; z-index: -1; inset: 5% 2%;
          border-radius: 42% 58% 55% 45% / 46% 38% 62% 54%;
          background:
            radial-gradient(ellipse at 70% 25%, rgba(201,169,110,0.28), transparent 55%),
            linear-gradient(145deg, rgba(255,255,255,0.74), rgba(232,220,199,0.56));
          border: 1px solid rgba(255,255,255,0.8);
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.8);
        }
        .hl-showcase-card {
          width: min(390px, 88%); padding: 28px;
          border: 1px solid rgba(232,228,220,0.9); border-radius: 26px;
          background: rgba(250,250,248,0.94);
          box-shadow: 0 28px 70px rgba(50,38,21,0.16);
          transform: rotate(-2deg);
        }
        .hl-showcase-kicker {
          display: flex; align-items: center; justify-content: space-between;
          color: #9C8E7A; font-size: 10px; font-weight: 600;
          letter-spacing: 0.13em; text-transform: uppercase;
        }
        .hl-showcase-index {
          display: grid; place-items: center; width: 28px; height: 28px;
          border-radius: 50%; background: #F0EBE1; color: #8B6B3D;
          font-size: 11px; letter-spacing: 0;
        }
        .hl-showcase-title {
          margin: 22px 0 10px; font-size: 31px; line-height: 1.1;
          letter-spacing: -0.035em;
        }
        .hl-showcase-title em { color: #9A7541; font-weight: 400; }
        .hl-showcase-copy { color: #7A6A52; font-size: 13px; line-height: 1.65; }
        .hl-mood-list { display: grid; gap: 9px; margin-top: 22px; }
        .hl-mood-item {
          display: flex; align-items: center; gap: 11px;
          padding: 11px 12px; border: 1px solid #EEE9DF;
          border-radius: 12px; background: rgba(255,255,255,0.76);
          color: #5A4C38; font-size: 12px; font-weight: 500;
        }
        .hl-mood-dot { width: 9px; height: 9px; border-radius: 50%; flex: 0 0 auto; }
        .hl-mood-dot-calm { background: #9AB49A; }
        .hl-mood-dot-curious { background: #C9A96E; }
        .hl-mood-dot-bright { background: #D99976; }
        .hl-showcase-foot {
          display: flex; align-items: center; gap: 8px;
          margin-top: 18px; padding-top: 15px; border-top: 1px solid #EEE9DF;
          color: #9C8E7A; font-size: 11px;
        }
        .hl-showcase-foot-mark {
          display: grid; place-items: center; width: 23px; height: 23px;
          border-radius: 8px; background: #F0EBE1; color: #8B6B3D;
        }
        .hl-float-note {
          position: absolute; display: flex; align-items: center; gap: 10px;
          padding: 12px 15px; border: 1px solid rgba(232,228,220,0.92);
          border-radius: 15px; background: rgba(250,250,248,0.95);
          box-shadow: 0 12px 30px rgba(50,38,21,0.11);
          color: #5A4C38; font-size: 11px; font-weight: 600;
        }
        .hl-float-note span {
          display: grid; place-items: center; width: 28px; height: 28px;
          border-radius: 9px; background: #F0EBE1; color: #8B6B3D;
          font-size: 15px;
        }
        .hl-float-note-left { left: -4px; bottom: 42px; }
        .hl-float-note-right { right: -4px; top: 42px; }
        .hl-features-heading { max-width: 620px; margin: 0 auto 30px; text-align: center; }
        .hl-features-heading h2 {
          margin: 8px 0 10px; font-family: 'Playfair Display', serif;
          color: #1A1612; font-size: clamp(1.8rem, 3.5vw, 2.5rem);
          letter-spacing: -0.035em; line-height: 1.12;
        }
        .hl-features-heading p { color: #7A6A52; font-size: 14px; line-height: 1.7; }
        .hl-features-eyebrow {
          color: #9C8E7A !important; font-size: 10px !important;
          font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase;
        }
        .hl-card { text-align: left; }
        .hl-card-icon { margin-bottom: 4px; }

        @media (max-width: 900px) {
          .hl-hero {
            min-height: auto; grid-template-columns: minmax(0, 1fr) minmax(300px, 0.88fr);
            gap: 26px; padding: 58px 28px 68px;
          }
          .hl-hero-h1 { font-size: clamp(3rem, 6.4vw, 4.4rem); }
          .hl-showcase { min-height: 400px; }
          .hl-showcase-card { padding: 24px; }
        }
        @media (max-width: 700px) {
          .hl-appbar-inner { height: 62px; padding: 0 20px; }
          .hl-hero {
            grid-template-columns: 1fr; gap: 20px;
            padding: 54px 24px 48px;
          }
          .hl-hero-copy { max-width: 600px; margin: 0 auto; }
          .hl-hero-h1 { font-size: clamp(3rem, 10vw, 4.5rem); }
          .hl-hero-p { font-size: 16px; }
          .hl-btn-group { flex-direction: row; align-items: stretch; }
          .hl-btn { width: auto; max-width: none; flex: 1 1 170px; }
          .hl-showcase { width: min(100%, 500px); min-height: 390px; margin: 0 auto; }
          .hl-float-note-left { left: 0; bottom: 22px; }
          .hl-float-note-right { right: 0; top: 22px; }
          .hl-features { padding-top: 35px; }
        }
        @media (max-width: 480px) {
          .hl-brand-name { display: inline; font-size: 19px; }
          .hl-nav { gap: 0; }
          .hl-nav-link { padding: 8px 12px; }
          .hl-hero { padding: 42px 20px 34px; }
          .hl-hero-eyebrow { margin-bottom: 20px; font-size: 9px; }
          .hl-hero-h1 { font-size: clamp(2.8rem, 12vw, 3.5rem); }
          .hl-btn-group { flex-direction: column; }
          .hl-btn { width: 100%; }
          .hl-showcase { min-height: 360px; }
          .hl-showcase-card { width: 88%; padding: 21px; }
          .hl-showcase-title { font-size: 27px; }
          .hl-float-note { padding: 9px 11px; font-size: 10px; }
          .hl-float-note-left { left: -2px; bottom: 13px; }
          .hl-float-note-right { right: -2px; top: 13px; }
          .hl-features { padding-right: 20px; padding-left: 20px; }
        }
      `}</style>

      <div className="hl-root">
        {/* Blobs */}
        <div className="hl-blob hl-blob-1" />
        <div className="hl-blob hl-blob-2" />
        <div className="hl-blob hl-blob-3" />

        {/* Appbar */}
        <header className="hl-appbar">
          <div className="hl-appbar-inner">
            <a href="/" className="hl-brand">
              <div className="hl-logo-mark">
                <Image src="/images/logo-96.webp" alt="Yayvo" width={24} height={24} priority unoptimized style={{ objectFit: "contain" }} />
              </div>
              <span className="hl-brand-name">Yayvo</span>
            </a>
            <nav className="hl-nav">
              <Link href="#why-yayvo" className="hl-nav-link">Why Yayvo</Link>
              <Link href="/login" className="hl-nav-link primary">Sign In</Link>
            </nav>
          </div>
        </header>

        {/* Hero */}
        <section className="hl-hero">
          <div className="hl-hero-copy">
            <div className="hl-hero-eyebrow">
              <div className="hl-hero-eyebrow-dot" />
              Sentiment-first product discovery
            </div>
            <h1 className="hl-hero-h1">
              Find what <span>feels right.</span>
            </h1>
            <p className="hl-hero-p">
              Discover products through the feelings, stories, and everyday moments behind them.
            </p>
            <p className="hl-hero-sub">
              Yayvo puts <strong>real sentiment</strong> ahead of star ratings, helping you find things that fit your life.
            </p>

            <div className="hl-btn-group">
              <Link href="/register/consumer" className="hl-btn hl-btn-dark">
                Explore as a consumer <span aria-hidden="true">→</span>
              </Link>
              <Link href="/register/retailer" className="hl-btn hl-btn-gold">
                Join as a retailer
              </Link>
            </div>
          </div>
          <div className="hl-showcase" aria-hidden="true">
            <div className="hl-showcase-glow" />
            <div className="hl-float-note hl-float-note-right">
              <span>✦</span>
              Choose by feeling
            </div>
            <div className="hl-showcase-card">
              <div className="hl-showcase-kicker">
                <span>A little inspiration</span>
                <span className="hl-showcase-index">01</span>
              </div>
              <h2 className="hl-showcase-title">What would feel good <em>today?</em></h2>
              <p className="hl-showcase-copy">
                Start with a feeling. Find thoughtful products and the stories people share about them.
              </p>
              <div className="hl-mood-list">
                <div className="hl-mood-item"><span className="hl-mood-dot hl-mood-dot-calm" />A slower, calmer moment</div>
                <div className="hl-mood-item"><span className="hl-mood-dot hl-mood-dot-curious" />Something new to explore</div>
                <div className="hl-mood-item"><span className="hl-mood-dot hl-mood-dot-bright" />A small everyday delight</div>
              </div>
              <div className="hl-showcase-foot">
                <span className="hl-showcase-foot-mark">Y</span>
                More meaning in every find
              </div>
            </div>
            <div className="hl-float-note hl-float-note-left">
              <span>♡</span>
              Stories over star scores
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="hl-divider" id="why-yayvo">
          <div className="hl-divider-line" />
          <span className="hl-divider-label">A more human way to discover</span>
          <div className="hl-divider-line" />
        </div>

        {/* Features */}
        <section className="hl-features">
          <div className="hl-features-heading">
            <p className="hl-features-eyebrow">Discover with intention</p>
            <h2>More than what a product does.</h2>
            <p>Find the little details and honest feelings that make something right for you.</p>
          </div>
          <div className="hl-features-grid">
            <div className="hl-card">
              <div className="hl-card-icon">🌊</div>
              <div className="hl-card-title">Emotion-First Discovery</div>
              <p className="hl-card-body">Find products based on how they make you feel, not just what they do. Browse by mood, vibe, and sentiment.</p>
            </div>
            <div className="hl-card">
              <div className="hl-card-icon">✨</div>
              <div className="hl-card-title">Personalized For You</div>
              <p className="hl-card-body">Recommendations tailored to your mood and lifestyle — curated by real sentiment, not algorithms alone.</p>
            </div>
            <div className="hl-card">
              <div className="hl-card-icon">🤝</div>
              <div className="hl-card-title">Authentic Community</div>
              <p className="hl-card-body">Connect with real people sharing genuine experiences. No fake five-stars — just honest emotional reviews.</p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="hl-footer">
          © {new Date().getFullYear()} Yayvo
          <span className="hl-footer-dot" />
          Lifestyle discovery through emotional design
        </footer>
      </div>
    </>
  );
}