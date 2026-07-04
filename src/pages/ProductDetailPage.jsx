import PageShell from "../components/PageShell";

export default function ProductDetailPage() {
  return (
    <PageShell
      pageId="product-detail"
      title="Product Details | Rang E Henna"
      description="Detailed product information for Rang E Henna best sellers."
    >
      <div><div className="topbar">
          <div className="container">
            <span>Best Seller Product Details</span>
            <span>Complete specs, usage, and ordering info</span>
          </div>
        </div>
        <header className="nav-wrap">
          <div className="container">
            <div className="nav">
              <a className="brand" href="/" aria-label="Rang E Henna home">
                <img src="/images/logo.png" alt="Rang E Henna logo" />
              </a>
              <nav className="links" aria-label="Primary navigation">
                <a className="nav-link" data-link="home" href="/">Home</a>
                <a className="nav-link" data-link="products" href="/products">Products</a>
                <a className="nav-link" data-link="about" href="/about">About</a>
                <a className="nav-link" data-link="contact" href="/contact">Contact</a>
              </nav>
              <div className="actions">
                <a className="btn btn-icon" href="#" aria-label="Open cart">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M3 5h2l2.1 10.1a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L20 8H7" />
                    <circle cx={10} cy={19} r="1.4" />
                    <circle cx={17} cy={19} r="1.4" />
                  </svg>
                </a>
                <button id="menuBtn" className="menu" type="button" aria-expanded="false" aria-label="Open menu">+</button>
              </div>
            </div>
            <div id="mobileMenu" className="mobile">
              <a href="/">Home</a>
              <a href="/products">Products</a>
              <a href="/about">About</a>
              <a href="/contact">Contact</a>
            </div>
          </div>
        </header>
        <main>
          <section>
            <div className="container">
              <header className="section-head reveal">
                <div>
                  <h1 className="h1">Product Details</h1>
                  <p>Complete overview with quality notes, ideal usage, and direct ordering support.</p>
                </div>
                <a className="pill" href="/#best-sellers">Back to Best Sellers</a>
              </header>
              <div className="detail-layout reveal">
                <figure className="detail-media">
                  <img id="detailImage" src="/images/04.jpeg" alt="Rang E Henna product" />
                </figure>
                <article className="detail-panel">
                  <span id="detailBadge" className="badge">Bridal</span>
                  <h2 id="detailTitle">Signature Bridal Cone</h2>
                  <p id="detailDescription">Detailed product information will appear here.</p>
                  <div className="detail-meta">
                    <span id="detailPrice" className="price">PKR 650</span>
                    <span id="detailUnit">Per Cone</span>
                  </div>
                  <div className="detail-list-wrap">
                    <h3>Key Highlights</h3>
                    <ul id="detailHighlights" className="detail-list" />
                  </div>
                  <div className="detail-actions">
                    <div className="qty">
                      <label htmlFor="detailQty">Qty</label>
                      <input id="detailQty" type="number" min={1} defaultValue={1} />
                    </div>
                    <button id="detailOrderBtn" className="btn btn-main" type="button">Order on WhatsApp</button>
                    <a className="btn btn-soft" href="/products">View Full Catalog</a>
                  </div>
                </article>
              </div>
            </div>
          </section>
          <section>
            <div className="container split">
              <article className="card reveal">
                <h3>What You Get</h3>
                <p id="detailIncludesText">In-box and packaging details will appear here based on selected product.</p>
                <ul id="detailIncludes" className="detail-list" />
              </article>
              <article className="card reveal">
                <h3>Best For</h3>
                <p id="detailBestForText">Recommended usage scenarios are shown here for selected product.</p>
                <ul id="detailBestFor" className="detail-list" />
              </article>
            </div>
          </section>
          <section>
            <div className="container">
              <header className="section-head reveal">
                <div>
                  <h2>More Best Sellers</h2>
                  <p>Explore other top picks from the same collection.</p>
                </div>
              </header>
              <div id="relatedProducts" className="grid-4" />
            </div>
          </section>
        </main>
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
              </div>
            </div>
            <div className="copy">
              <span>Copyright <span id="year" /> Rang E Henna. All rights reserved.</span>
              <span>Retail Product Store</span>
            </div>
          </div>
        </footer>
        <a id="floatWa" className="float-wa" href="#" aria-label="Order on WhatsApp"><svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M13.601 2.326A7.854 7.854 0 0 0 8.018 0C3.642 0 .079 3.563.079 7.942c0 1.4.366 2.773 1.06 3.983L0 16l4.191-1.1a7.9 7.9 0 0 0 3.826.977h.003c4.376 0 7.938-3.563 7.938-7.942a7.9 7.9 0 0 0-2.357-5.609M8.021 14.548h-.002a6.57 6.57 0 0 1-3.345-.92l-.24-.144-2.486.652.665-2.428-.156-.249a6.54 6.54 0 0 1-1.004-3.506c.001-3.627 2.957-6.579 6.588-6.579a6.56 6.56 0 0 1 4.666 1.936 6.56 6.56 0 0 1 1.928 4.674c-.001 3.627-2.957 6.578-6.588 6.578"/><path d="M11.815 10.588c-.198-.099-1.17-.578-1.353-.643-.182-.066-.315-.099-.448.099-.132.198-.513.643-.63.775-.116.132-.231.149-.429.05-.197-.1-.833-.307-1.588-.98-.588-.524-.985-1.17-1.1-1.367-.116-.198-.012-.305.087-.404.09-.089.198-.231.297-.347.1-.116.132-.198.198-.33.066-.132.033-.248-.017-.347-.05-.099-.448-1.08-.613-1.479-.161-.387-.324-.334-.448-.34q-.164-.007-.347-.008a.67.67 0 0 0-.479.223c-.165.178-.628.613-.628 1.495 0 .882.644 1.736.733 1.855.09.116 1.26 1.925 3.054 2.7.427.185.76.295 1.02.378.429.136.819.117 1.128.071.344-.051 1.058-.433 1.207-.85.149-.417.149-.775.116-.85-.033-.074-.182-.116-.38-.215"/></svg></a></div>
    </PageShell>
  );
}

