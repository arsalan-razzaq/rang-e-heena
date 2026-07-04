import PageShell from "../components/PageShell";
import FooterSocialLinks from "../components/site/FooterSocialLinks";

export default function WholesalePage() {
  return (
    <PageShell
      pageId="wholesale"
      title="Wholesale | Rang E Henna"
      description="Wholesale supply for salons, resellers, and event vendors with tiered pricing."
    >
      <div><div className="topbar">
          <div className="container">
            <span>Wholesale Supply Program</span>
            <span>For salons, stores, and event vendors</span>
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
                <a className="nav-link" data-link="wholesale" href="/wholesale">Wholesale</a>
                <a className="nav-link" data-link="contact" href="/contact">Contact</a>
              </nav>
              <div className="actions">
                <a className="btn btn-soft" href="/products">Retail Catalog</a>
                <a className="btn btn-main" href="/contact">Wholesale Inquiry</a>
                <button id="menuBtn" className="menu" type="button" aria-expanded="false" aria-label="Open menu">+</button>
              </div>
            </div>
            <div id="mobileMenu" className="mobile">
              <a href="/">Home</a>
              <a href="/products">Products</a>
              <a href="/about">About</a>
              <a href="/wholesale">Wholesale</a>
              <a href="/contact">Contact</a>
            </div>
          </div>
        </header>
        <main>
          <section>
            <div className="container split">
              <article className="card reveal">
                <span className="eyebrow"><i />Bulk Partnerships</span>
                <h1 className="h1">Stable Supply For Growing Businesses</h1>
                <p>If you run a salon, reseller page, or event supply setup, we can support recurring bulk dispatch with better rates and priority handling.</p>
                <p>Custom labeling and private-pack options are also available for serious volume buyers.</p>
                <div className="hero-actions">
                  <a className="btn btn-main" href="/contact">Send Inquiry</a>
                  <a className="btn btn-soft" href="/products">View Retail Products</a>
                </div>
              </article>
              <figure className="gallery-img reveal" style={{minHeight: 420}}>
                <img src="/images/03.jpeg" alt="Wholesale product branding" />
              </figure>
            </div>
          </section>
          <section>
            <div className="container">
              <header className="section-head reveal">
                <div>
                  <h2>Indicative Volume Slabs</h2>
                  <p>Final rates are confirmed based on product mix and delivery city.</p>
                </div>
                <span className="pill">Business Pricing</span>
              </header>
              <div className="grid-3">
                <article className="info-card reveal">
                  <h3>Starter Slab</h3>
                  <p><strong>50 - 99 pieces</strong><br />Ideal for small pages and home-based sellers.<br />Estimated saving: 8% - 10%</p>
                </article>
                <article className="info-card reveal">
                  <h3>Growth Slab</h3>
                  <p><strong>100 - 249 pieces</strong><br />Best for active retail counters and event inventory.<br />Estimated saving: 12% - 16%</p>
                </article>
                <article className="info-card reveal">
                  <h3>Partner Slab</h3>
                  <p><strong>250+ pieces</strong><br />For high-volume buyers with repeat schedules.<br />Estimated saving: 18%+</p>
                </article>
              </div>
            </div>
          </section>
          <section>
            <div className="container split">
              <article className="card reveal">
                <h3>Wholesale Includes</h3>
                <div className="timeline">
                  <div className="step"><strong>Inventory Planning</strong><p>Recommended quantity planning aligned with your sales cycle.</p></div>
                  <div className="step"><strong>Priority Packing</strong><p>Bulk orders receive separated packing and clear batch labeling.</p></div>
                  <div className="step"><strong>Branding Support</strong><p>Private label sleeves and custom visual options (volume-dependent).</p></div>
                  <div className="step"><strong>Repeat Order Fast Track</strong><p>Faster reorder workflow for existing wholesale clients.</p></div>
                </div>
              </article>
              <article className="form-card reveal">
                <h3>Quick Wholesale Form</h3>
                <p>Submitting the form instantly prepares a WhatsApp inquiry message.</p>
                <form id="quickOrderForm" className="form">
                  <div className="form-2">
                    <div className="form-row">
                      <label htmlFor="qName">Business Name</label>
                      <input id="qName" type="text" required placeholder="Your business or store name" />
                    </div>
                    <div className="form-row">
                      <label htmlFor="qPhone">Phone</label>
                      <input id="qPhone" type="tel" required placeholder="e.g. +92 3xx xxxxxxx" />
                    </div>
                  </div>
                  <div className="form-2">
                    <div className="form-row">
                      <label htmlFor="qCity">City</label>
                      <input id="qCity" type="text" required placeholder="Your city" />
                    </div>
                    <div className="form-row">
                      <label htmlFor="qProduct">Main Product</label>
                      <select id="qProduct" required>
                        <option value="Wholesale - Royal Bridal Cone">Royal Bridal Cone</option>
                        <option value="Wholesale - Festive Family Pack">Festive Family Pack</option>
                        <option value="Wholesale - Event Stall Pack">Event Stall Pack</option>
                        <option value="Wholesale - Mixed Product Order">Mixed Product Order</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-2">
                    <div className="form-row">
                      <label htmlFor="qQty">Estimated Quantity</label>
                      <input id="qQty" type="number" min={1} defaultValue={100} required />
                    </div>
                    <div className="form-row">
                      <label htmlFor="qNotes">Notes</label>
                      <input id="qNotes" type="text" placeholder="Reseller page / private label / urgency" />
                    </div>
                  </div>
                  <button className="btn btn-main" type="submit">Send Wholesale Inquiry</button>
                  <p className="small">Response window: 1-24 hours depending on order volume.</p>
                </form>
              </article>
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
                <p>Wholesale-ready henna products designed for stable resale and repeat ordering.</p>
              </div>
              <div>
                <h3>Quick Links</h3>
                <p><a href="/">Home</a><br /><a href="/products">Products</a><br /><a href="/about">About</a><br /><a href="/contact">Contact</a></p>
              </div>
              <div>
                <h3>Contact</h3>
                <p>WhatsApp: +92 310 8501715<br />Email: info@rangehenna.com<br />Karachi, Pakistan</p>
                <FooterSocialLinks />
              </div>
            </div>
            <div className="copy">
              <span>Copyright <span id="year" /> Rang E Henna. All rights reserved.</span>
              <span>Wholesale slabs are volume dependent</span>
            </div>
          </div>
        </footer>
        <a id="floatWa" className="float-wa" href="#" aria-label="Order on WhatsApp"><svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M13.601 2.326A7.854 7.854 0 0 0 8.018 0C3.642 0 .079 3.563.079 7.942c0 1.4.366 2.773 1.06 3.983L0 16l4.191-1.1a7.9 7.9 0 0 0 3.826.977h.003c4.376 0 7.938-3.563 7.938-7.942a7.9 7.9 0 0 0-2.357-5.609M8.021 14.548h-.002a6.57 6.57 0 0 1-3.345-.92l-.24-.144-2.486.652.665-2.428-.156-.249a6.54 6.54 0 0 1-1.004-3.506c.001-3.627 2.957-6.579 6.588-6.579a6.56 6.56 0 0 1 4.666 1.936 6.56 6.56 0 0 1 1.928 4.674c-.001 3.627-2.957 6.578-6.588 6.578"/><path d="M11.815 10.588c-.198-.099-1.17-.578-1.353-.643-.182-.066-.315-.099-.448.099-.132.198-.513.643-.63.775-.116.132-.231.149-.429.05-.197-.1-.833-.307-1.588-.98-.588-.524-.985-1.17-1.1-1.367-.116-.198-.012-.305.087-.404.09-.089.198-.231.297-.347.1-.116.132-.198.198-.33.066-.132.033-.248-.017-.347-.05-.099-.448-1.08-.613-1.479-.161-.387-.324-.334-.448-.34q-.164-.007-.347-.008a.67.67 0 0 0-.479.223c-.165.178-.628.613-.628 1.495 0 .882.644 1.736.733 1.855.09.116 1.26 1.925 3.054 2.7.427.185.76.295 1.02.378.429.136.819.117 1.128.071.344-.051 1.058-.433 1.207-.85.149-.417.149-.775.116-.85-.033-.074-.182-.116-.38-.215"/></svg></a></div>
    </PageShell>
  );
}


