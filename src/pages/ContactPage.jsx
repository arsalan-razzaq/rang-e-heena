import PageShell from "../components/PageShell";
import FooterSocialLinks from "../components/site/FooterSocialLinks";

export default function ContactPage() {
  return (
    <PageShell
      pageId="contact"
      title="Contact & Order | Rang E Henna"
      description="Place a product order via WhatsApp and contact Rang E Henna for rates and delivery."
    >
      <div><div className="topbar">
          <div className="container">
            <span>Contact &amp; Ordering</span>
            <span>Fast response on WhatsApp</span>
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
          <section className="contact-hero">
            <div className="container contact-hero-grid">
              <article className="contact-hero-copy reveal">
                <span className="eyebrow"><i />Order Desk + Support Team</span>
                <h1 className="h1">Professional Ordering Support For Retail And Event Buyers</h1>
                <p>The Rang E Henna contact desk quickly evaluates your requirements. Product selection, quantity planning, delivery timelines, and support coordination are handled in a structured format on WhatsApp.</p>
                <div className="contact-hero-actions">
                  <a className="btn btn-main" href="#order-form">Start Quick Order</a>
                  <a className="btn btn-soft" href="https://wa.me/923108501715?text=Hello%20Rang%20E%20Henna%20Team%2C%20I%20would%20like%20to%20share%20my%20order%20details.">Open WhatsApp</a>
                </div>
                <div className="contact-kpi-grid">
                  <article className="contact-kpi"><strong>1-24h</strong><span>Response Window</span></article>
                  <article className="contact-kpi"><strong>6 Days</strong><span>Support Availability</span></article>
                  <article className="contact-kpi"><strong>98%</strong><span>Repeat Buyers</span></article>
                </div>
              </article>

              <aside className="contact-hero-panel reveal">
                <h2>Direct Channels</h2>
                <p>For faster communication, include product, quantity, city, and urgency in your order message.</p>
                <div className="contact-lines">
                  <div className="contact-line">WhatsApp: <strong>+92 310 8501715</strong></div>
                  <div className="contact-line">Email: <strong>info@rangehenna.com</strong></div>
                  <div className="contact-line">Location: <strong>Karachi, Pakistan</strong></div>
                  <div className="contact-line">Business Hours: <strong>Mon - Sat, 11am - 9pm</strong></div>
                </div>
                <div className="contact-panel-note">
                  <strong>Priority Tip:</strong> Share your event date and required quantity in the first message for faster confirmation.
                </div>
              </aside>
            </div>
          </section>

          <section className="contact-main">
            <div className="container split contact-main-grid">
              <article className="form-card contact-order-card reveal" id="order-form">
                <header className="contact-block-head">
                  <h3>Quick Order Form</h3>
                  <span className="pill">Structured Request</span>
                </header>
                <p>Fill in the required details. On submit, a preformatted WhatsApp message opens automatically in a clean order format.</p>
                <form id="quickOrderForm" className="form">
                  <div className="form-2">
                    <div className="form-row">
                      <label htmlFor="qName">Full Name</label>
                      <input id="qName" type="text" required placeholder="Your full name" />
                    </div>
                    <div className="form-row">
                      <label htmlFor="qPhone">Phone Number</label>
                      <input id="qPhone" type="tel" required placeholder="e.g. +92 3xx xxxxxxx" />
                    </div>
                  </div>
                  <div className="form-2">
                    <div className="form-row">
                      <label htmlFor="qCity">City</label>
                      <input id="qCity" type="text" required placeholder="Your city" />
                    </div>
                    <div className="form-row">
                      <label htmlFor="qProduct">Product</label>
                      <select id="qProduct" required>
                        <option value="Royal Bridal Cone">Royal Bridal Cone</option>
                        <option value="Classic Daily Cone">Classic Daily Cone</option>
                        <option value="Festive Family Pack">Festive Family Pack</option>
                        <option value="Event Stall Pack">Event Stall Pack</option>
                        <option value="Classic Gift Box">Classic Gift Box</option>
                        <option value="Mixed Product Order">Mixed Product Order</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-2">
                    <div className="form-row">
                      <label htmlFor="qQty">Quantity</label>
                      <input id="qQty" type="number" min={1} defaultValue={1} required />
                    </div>
                    <div className="form-row">
                      <label htmlFor="qNotes">Extra Notes</label>
                      <input id="qNotes" type="text" placeholder="Color preference, urgency, etc." />
                    </div>
                  </div>
                  <button className="btn btn-main" type="submit">Send Order On WhatsApp</button>
                  <p className="small">Exact delivery charges are confirmed based on city and parcel weight.</p>
                </form>
              </article>

              <article className="card contact-support-card reveal">
                <header className="contact-block-head">
                  <h3>Order Lifecycle</h3>
                  <span className="pill">Transparent Process</span>
                </header>
                <p>Every order follows a clear workflow to prevent delays and confusion.</p>
                <div className="timeline contact-timeline">
                  <div className="step"><strong>Step 01 - Requirement Check</strong><p>Our team verifies quantity, city, and product availability.</p></div>
                  <div className="step"><strong>Step 02 - Confirmation & Dispatch</strong><p>After order confirmation, packing and courier processing are initiated.</p></div>
                  <div className="step"><strong>Step 03 - Tracking & Support</strong><p>Tracking updates and delivery support are shared directly on WhatsApp.</p></div>
                </div>
              </article>
            </div>
          </section>

          <section className="contact-faq">
            <div className="container">
              <header className="section-head reveal">
                <div>
                  <h2>Common Questions</h2>
                  <p>Most frequent order-related queries from retail and bulk buyers.</p>
                </div>
                <span className="pill">FAQ</span>
              </header>
              <div className="grid-3">
                <article className="info-card reveal">
                  <h3>Minimum Order?</h3>
                  <p>Single-unit orders are possible, and quantity-based options can be discussed.</p>
                </article>
                <article className="info-card reveal">
                  <h3>Delivery Time?</h3>
                  <p>Delivery timelines vary by city and courier route; dispatch updates are provided on WhatsApp.</p>
                </article>
                <article className="info-card reveal">
                  <h3>Custom Label?</h3>
                  <p>Yes, private labeling is available for high-volume orders, subject to quantity commitments.</p>
                </article>
              </div>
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
                <p>Product-first henna brand with reliable retail ordering support.</p>
              </div>
              <div>
                <h3>Quick Links</h3>
                <p><a href="/">Home</a><br /><a href="/products">Products</a><br /><a href="/about">About</a></p>
              </div>
              <div>
                <h3>Contact</h3>
                <p>WhatsApp: +92 310 8501715<br />Email: info@rangehenna.com<br />Karachi, Pakistan</p>
                <FooterSocialLinks />
              </div>
            </div>
            <div className="copy">
              <span>Copyright <span id="year" /> Rang E Henna. All rights reserved.</span>
              <span>Order support available 6 days/week</span>
            </div>
          </div>
        </footer>
        <a id="floatWa" className="float-wa" href="#" aria-label="Order on WhatsApp"><svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M13.601 2.326A7.854 7.854 0 0 0 8.018 0C3.642 0 .079 3.563.079 7.942c0 1.4.366 2.773 1.06 3.983L0 16l4.191-1.1a7.9 7.9 0 0 0 3.826.977h.003c4.376 0 7.938-3.563 7.938-7.942a7.9 7.9 0 0 0-2.357-5.609M8.021 14.548h-.002a6.57 6.57 0 0 1-3.345-.92l-.24-.144-2.486.652.665-2.428-.156-.249a6.54 6.54 0 0 1-1.004-3.506c.001-3.627 2.957-6.579 6.588-6.579a6.56 6.56 0 0 1 4.666 1.936 6.56 6.56 0 0 1 1.928 4.674c-.001 3.627-2.957 6.578-6.588 6.578"/><path d="M11.815 10.588c-.198-.099-1.17-.578-1.353-.643-.182-.066-.315-.099-.448.099-.132.198-.513.643-.63.775-.116.132-.231.149-.429.05-.197-.1-.833-.307-1.588-.98-.588-.524-.985-1.17-1.1-1.367-.116-.198-.012-.305.087-.404.09-.089.198-.231.297-.347.1-.116.132-.198.198-.33.066-.132.033-.248-.017-.347-.05-.099-.448-1.08-.613-1.479-.161-.387-.324-.334-.448-.34q-.164-.007-.347-.008a.67.67 0 0 0-.479.223c-.165.178-.628.613-.628 1.495 0 .882.644 1.736.733 1.855.09.116 1.26 1.925 3.054 2.7.427.185.76.295 1.02.378.429.136.819.117 1.128.071.344-.051 1.058-.433 1.207-.85.149-.417.149-.775.116-.85-.033-.074-.182-.116-.38-.215"/></svg></a></div>
    </PageShell>
  );
}


