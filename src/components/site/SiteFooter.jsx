import FooterSocialLinks from "./FooterSocialLinks";

export default function SiteFooter() {
  return (
    <>
      <footer>
        <div className="container">
          <div className="footer-grid">
            <div>
              <a className="footer-brand-logo" href="/" aria-label="Rang E Henna home">
                <img src="/images/logo.png" alt="Rang E Henna logo" />
              </a>
              <p>Premium henna products for personal use and events across Pakistan.</p>
            </div>
            <div>
              <h3>Quick Links</h3>
              <p><a href="/products">Products</a><br /><a href="/about">About</a><br /><a href="/contact">Contact</a></p>
            </div>
            <div>
              <h3>Contact</h3>
              <p>WhatsApp: +92 310 8501715<br />Email: info@rangehenna.com<br />Karachi, Pakistan</p>
              <FooterSocialLinks />
            </div>
          </div>
          <div className="copy">
            <span>Copyright <span id="year" /> Rang E Henna. All rights reserved.</span>
            <span>Retail Product Store</span>
          </div>
        </div>
      </footer>
      <a
        id="floatWa"
        className="float-wa"
        href="https://wa.me/923108501715?text=Hello%20Rang%20E%20Henna%20Team%2C%20please%20share%20the%20catalog%20and%20latest%20rates."
        aria-label="Order on WhatsApp"
      >
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M13.601 2.326A7.854 7.854 0 0 0 8.018 0C3.642 0 .079 3.563.079 7.942c0 1.4.366 2.773 1.06 3.983L0 16l4.191-1.1a7.9 7.9 0 0 0 3.826.977h.003c4.376 0 7.938-3.563 7.938-7.942a7.9 7.9 0 0 0-2.357-5.609M8.021 14.548h-.002a6.57 6.57 0 0 1-3.345-.92l-.24-.144-2.486.652.665-2.428-.156-.249a6.54 6.54 0 0 1-1.004-3.506c.001-3.627 2.957-6.579 6.588-6.579a6.56 6.56 0 0 1 4.666 1.936 6.56 6.56 0 0 1 1.928 4.674c-.001 3.627-2.957 6.578-6.588 6.578"/><path d="M11.815 10.588c-.198-.099-1.17-.578-1.353-.643-.182-.066-.315-.099-.448.099-.132.198-.513.643-.63.775-.116.132-.231.149-.429.05-.197-.1-.833-.307-1.588-.98-.588-.524-.985-1.17-1.1-1.367-.116-.198-.012-.305.087-.404.09-.089.198-.231.297-.347.1-.116.132-.198.198-.33.066-.132.033-.248-.017-.347-.05-.099-.448-1.08-.613-1.479-.161-.387-.324-.334-.448-.34q-.164-.007-.347-.008a.67.67 0 0 0-.479.223c-.165.178-.628.613-.628 1.495 0 .882.644 1.736.733 1.855.09.116 1.26 1.925 3.054 2.7.427.185.76.295 1.02.378.429.136.819.117 1.128.071.344-.051 1.058-.433 1.207-.85.149-.417.149-.775.116-.85-.033-.074-.182-.116-.38-.215"/></svg>
      </a>
    </>
  );
}
