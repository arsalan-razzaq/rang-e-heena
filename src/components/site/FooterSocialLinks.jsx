export default function FooterSocialLinks() {
  return (
    <div className="footer-socials" aria-label="Follow Rang E Henna on social media">
      <a
        className="footer-social-link"
        href="https://www.instagram.com/_rangehenna?igsh=MThqMXhubGFxN3U4dQ%3D%3D&utm_source=qr"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow on Instagram"
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5.2" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="17.2" cy="6.9" r="1.1" fill="currentColor" stroke="none" />
        </svg>
      </a>
      <a
        className="footer-social-link"
        href="https://www.facebook.com/share/1Dee5B64ss/?mibextid=wwXIfr"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow on Facebook"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M13 21v-8.3h3l.5-3.5H13V7.1c0-1 .4-1.9 2-1.9h1.7V2.1C16.4 2 15.8 2 15.1 2 12.7 2 11 3.5 11 6v3.2H8v3.5h3V21" />
        </svg>
      </a>
    </div>
  );
}
