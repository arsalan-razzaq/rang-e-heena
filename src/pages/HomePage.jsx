import PageShell from "../components/PageShell";

export default function HomePage() {
  return (
    <PageShell
      pageId="home"
      title="Rang E Henna | Premium Henna Products"
      description="Rang E Henna premium cones, bridal blends, and gift packs for events and daily use."
    >
      <div><div className="topbar">
          <div className="container">
            <span>Premium Henna Products | Retail Supply</span>
            <span>Same-day dispatch for confirmed orders</span>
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
          <section className="hero">
            <div className="container">
              <div className="hero-grid">
                <article className="hero-copy reveal">
                  <span className="eyebrow"><i />Clean Blend, Rich Color, Fast Shipping</span>
                  <h1>Henna Products That Sell Well And Stain Beautifully</h1>
                  <p>Rang E Henna provides ready-to-sell cones, bridal blends, and curated gift packs with consistent quality. Every batch is prepared with careful texture control, clean flow, and stain-focused performance so results stay dependable. We support individual buyers with secure packaging, clear product details, and fast order handling from inquiry to delivery.</p>
                  <div className="hero-actions">
                    <a className="btn btn-main" href="/products">Shop Products</a>
                    <a className="btn btn-soft" href="#ops-flow">Order Process</a>
                  </div>
                  <div className="stats">
                    <div className="stat"><strong>20k+</strong><span>Cones Sold</span></div>
                    <div className="stat"><strong>98%</strong><span>Repeat Buyers</span></div>
                    <div className="stat"><strong>24h</strong><span>Order Response</span></div>
                  </div>
                </article>
                <aside className="hero-media reveal">
                  <figure className="lead">
                    <img src="/images/04.jpeg" alt="Rang E Henna featured products" />
                  </figure>
                  <div className="hero-mini">
                    <figure><img src="/images/01.jpeg" alt="Henna sample" /></figure>
                    <figure><img src="/images/02.jpeg" alt="Henna blend" /></figure>
                    <figure><img src="/images/03.jpeg" alt="Henna cone setup" /></figure>
                  </div>
                  <p className="hero-note"><strong>Need product details?</strong> Complete catalog, latest rates, and delivery information are available on this website.</p>
                </aside>
              </div>
            </div>
          </section>
          <section id="best-sellers">
            <div className="container">
              <header className="section-head reveal">
                <div>
                  <h2>Best Sellers</h2>
                  <p>Most ordered products for bridal events, Eid stalls, and daily henna use.</p>
                </div>
                <span className="pill">Top Rated Picks</span>
              </header>
              <div className="grid-4 best-grid">
                <article className="product-card best-card reveal">
                  <a className="best-card-link" href="/product-detail?item=signature-bridal" aria-label="View Signature Bridal Cone details">
                    <div className="best-visual">
                      <img src="/images/04.jpeg" alt="Signature Bridal Cone" />
                      <span className="best-tag">Bridal Choice</span>
                    </div>
                    <div className="card-body">
                      <p className="best-kicker">Signature Collection</p>
                      <h3>Signature Bridal Cone</h3>
                      <p className="best-copy">Fine-tip premium cone with smooth line release and deep bridal stain.</p>
                      <div className="best-specs"><span>Precision Tip</span><span>Dark Finish</span></div>
                      <div className="best-footer"><span className="price">PKR 650</span><span className="best-cta">Open Details<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7" /><path d="M9 7h8v8" /></svg></span></div>
                    </div>
                  </a>
                </article>
                <article className="product-card best-card reveal">
                  <a className="best-card-link" href="/product-detail?item=royal-bridal" aria-label="View Royal Bridal Cone details">
                    <div className="best-visual">
                      <img src="/images/03.jpeg" alt="Royal Bridal Cone" />
                      <span className="best-tag">Pro Bridal</span>
                    </div>
                    <div className="card-body">
                      <p className="best-kicker">Artist Grade</p>
                      <h3>Royal Bridal Cone</h3>
                      <p className="best-copy">High-pigment cone made for intricate bridal patterns and sharp detail work.</p>
                      <div className="best-specs"><span>High Pigment</span><span>Pro Control</span></div>
                      <div className="best-footer"><span className="price">PKR 690</span><span className="best-cta">Open Details<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7" /><path d="M9 7h8v8" /></svg></span></div>
                    </div>
                  </a>
                </article>
                <article className="product-card best-card reveal">
                  <a className="best-card-link" href="/product-detail?item=festive-pack" aria-label="View Festive Pack details">
                    <div className="best-visual">
                      <img src="/images/01.jpeg" alt="Festive Pack" />
                      <span className="best-tag">Top Bundle</span>
                    </div>
                    <div className="card-body">
                      <p className="best-kicker">Event Series</p>
                      <h3>Festive Pack (Set of 6)</h3>
                      <p className="best-copy">Balanced blend set made for family functions and high-use nights.</p>
                      <div className="best-specs"><span>6 Cone Set</span><span>Value Pack</span></div>
                      <div className="best-footer"><span className="price">PKR 3,400</span><span className="best-cta">Open Details<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7" /><path d="M9 7h8v8" /></svg></span></div>
                    </div>
                  </a>
                </article>
                <article className="product-card best-card reveal">
                  <a className="best-card-link" href="/product-detail?item=event-stall-pack" aria-label="View Event Stall Pack details">
                    <div className="best-visual">
                      <img src="/images/04.jpeg" alt="Event Stall Pack" />
                      <span className="best-tag">Event Favorite</span>
                    </div>
                    <div className="card-body">
                      <p className="best-kicker">Event Series Pro</p>
                      <h3>Event Stall Pack (12)</h3>
                      <p className="best-copy">Large set designed for stalls needing stable output through event hours.</p>
                      <div className="best-specs"><span>12 Cone Set</span><span>Event Pack</span></div>
                      <div className="best-footer"><span className="price">PKR 6,500</span><span className="best-cta">Open Details<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7" /><path d="M9 7h8v8" /></svg></span></div>
                    </div>
                  </a>
                </article>
                <article className="product-card best-card reveal">
                  <a className="best-card-link" href="/product-detail?item=daily-use" aria-label="View Daily Use Cone details">
                    <div className="best-visual">
                      <img src="/images/02.jpeg" alt="Daily Use Cone" />
                      <span className="best-tag">Daily Pick</span>
                    </div>
                    <div className="card-body">
                      <p className="best-kicker">Everyday Range</p>
                      <h3>Daily Use Cone</h3>
                      <p className="best-copy">Reliable everyday cone with easy handling and clean flow output.</p>
                      <div className="best-specs"><span>Quick Dry</span><span>Beginner Friendly</span></div>
                      <div className="best-footer"><span className="price">PKR 390</span><span className="best-cta">Open Details<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7" /><path d="M9 7h8v8" /></svg></span></div>
                    </div>
                  </a>
                </article>
                <article className="product-card best-card reveal">
                  <a className="best-card-link" href="/product-detail?item=soft-flow" aria-label="View Soft Flow Cone details">
                    <div className="best-visual">
                      <img src="/images/01.jpeg" alt="Soft Flow Cone" />
                      <span className="best-tag">Smooth Cone</span>
                    </div>
                    <div className="card-body">
                      <p className="best-kicker">Daily Pro</p>
                      <h3>Soft Flow Cone</h3>
                      <p className="best-copy">Light texture cone that gives clean strokes for regular use and new stylists.</p>
                      <div className="best-specs"><span>Soft Blend</span><span>Clean Lines</span></div>
                      <div className="best-footer"><span className="price">PKR 430</span><span className="best-cta">Open Details<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7" /><path d="M9 7h8v8" /></svg></span></div>
                    </div>
                  </a>
                </article>
                <article className="product-card best-card reveal">
                  <a className="best-card-link" href="/product-detail?item=gift-box-classic" aria-label="View Gift Box Classic details">
                    <div className="best-visual">
                      <img src="/images/03.jpeg" alt="Gift Box Classic" />
                      <span className="best-tag">Premium Gift</span>
                    </div>
                    <div className="card-body">
                      <p className="best-kicker">Gift Edition</p>
                      <h3>Gift Box Classic</h3>
                      <p className="best-copy">Presentation-ready premium box with curated cones and care insert.</p>
                      <div className="best-specs"><span>Gift Ready</span><span>Premium Packaging</span></div>
                      <div className="best-footer"><span className="price">PKR 4,250</span><span className="best-cta">Open Details<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7" /><path d="M9 7h8v8" /></svg></span></div>
                    </div>
                  </a>
                </article>
                <article className="product-card best-card reveal">
                  <a className="best-card-link" href="/product-detail?item=premium-gift-hamper" aria-label="View Premium Gift Hamper details">
                    <div className="best-visual">
                      <img src="/images/02.jpeg" alt="Premium Gift Hamper" />
                      <span className="best-tag">Luxury Gift</span>
                    </div>
                    <div className="card-body">
                      <p className="best-kicker">Premium Gifting</p>
                      <h3>Premium Gift Hamper</h3>
                      <p className="best-copy">Luxury hamper for festive gifting, premium clients, and bridal events.</p>
                      <div className="best-specs"><span>Luxury Pack</span><span>High Value</span></div>
                      <div className="best-footer"><span className="price">PKR 6,900</span><span className="best-cta">Open Details<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7" /><path d="M9 7h8v8" /></svg></span></div>
                    </div>
                  </a>
                </article>
              </div>
            </div>
          </section>
          <section className="ceo-section">
            <div className="container">
              <article className="ceo-card reveal">
                <figure className="ceo-photo">
                  <img src="/images/WhatsApp Image 2026-02-10 at 4.52.04 PM.jpeg" alt="Ayesha Hussain, CEO of Rang E Henna" />
                </figure>
                <div className="ceo-content">
                  <p className="ceo-kicker">CEO Message</p>
                  <h2>Ayesha Hussain</h2>
                  <p className="ceo-role">Founder &amp; CEO, Rang E Henna</p>
                  <p className="ceo-quote">"Our priority is not just to sell products, but to deliver quality, trust, and customer confidence with every order."</p>
                  <p>At Rang E Henna, we carefully monitor every batch to keep texture, flow, and stain performance consistent. Whether the order is small or event-scale, we work with clear communication and dependable dispatch.</p>
                  <div className="ceo-sign">
                    <p className="ceo-signature" aria-label="Signature of Ayesha Hussain">Ayesha Hussain</p>
                    <span>CEO, Rang E Henna</span>
                  </div>
                </div>
              </article>
            </div>
          </section>
          <section id="ops-flow" className="ops-section">
            <div className="container">
              <header className="ops-head reveal">
                <p className="ops-eyebrow">Operations Framework</p>
                <h2>Order Lifecycle</h2>
                <p>End-to-end workflow built for speed, clarity, and consistent execution from inquiry to delivery.</p>
              </header>
              <div className="ops-rail">
                <article className="ops-phase reveal">
                  <div className="ops-phase-top">
                    <span className="ops-phase-num">01</span>
                    <span className="ops-phase-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none">
                        <rect x={6} y={4} width={12} height={16} rx={2} />
                        <path d="M9 9h6" />
                        <path d="M9 12h4" />
                        <path d="M9 15l1.5 1.5L14 13" />
                      </svg>
                    </span>
                  </div>
                  <h3>Requirement Finalization</h3>
                  <p>Product mix, quantity plan, and delivery city are finalized before processing starts.</p>
                  <ul>
                    <li>Catalog and variant lock</li>
                    <li>Quantity and city confirmation</li>
                    <li>Final order scope approval</li>
                  </ul>
                </article>
                <article className="ops-phase reveal">
                  <div className="ops-phase-top">
                    <span className="ops-phase-num">02</span>
                    <span className="ops-phase-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none">
                        <path d="M7 3h7l3 3v14H7z" />
                        <path d="M14 3v4h4" />
                        <path d="M10 12h6" />
                        <path d="M10 15h6" />
                        <path d="M10 9h2" />
                      </svg>
                    </span>
                  </div>
                  <h3>Commercial Confirmation</h3>
                  <p>Rates, lead time, and order terms are aligned on WhatsApp for accurate execution.</p>
                  <ul>
                    <li>Rate and slab confirmation</li>
                    <li>Timeline commitment</li>
                    <li>Commercial sign-off</li>
                  </ul>
                </article>
                <article className="ops-phase reveal">
                  <div className="ops-phase-top">
                    <span className="ops-phase-num">03</span>
                    <span className="ops-phase-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none">
                        <path d="M3 7h11v9H3z" />
                        <path d="M14 10h4l3 3v3h-7z" />
                        <circle cx="7.5" cy={17} r="1.5" />
                        <circle cx="17.5" cy={17} r="1.5" />
                      </svg>
                    </span>
                  </div>
                  <h3>Dispatch and Tracking</h3>
                  <p>Orders are packed securely, dispatched fresh, and shared with real-time tracking updates.</p>
                  <ul>
                    <li>Batch QA before release</li>
                    <li>Transit-safe packaging</li>
                    <li>Tracking handoff and status updates</li>
                  </ul>
                </article>
              </div>
              <div className="ops-support-grid">
                <article className="ops-support-item reveal">
                  <div className="ops-support-head">
                    <span>24h</span>
                    <span className="ops-support-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none">
                        <circle cx={12} cy={12} r={8} />
                        <path d="M12 8v5l3 2" />
                      </svg>
                    </span>
                  </div>
                  <h4>Response Window</h4>
                  <p>Confirmed inquiries are handled within one business day.</p>
                </article>
                <article className="ops-support-item reveal">
                  <div className="ops-support-head">
                    <span>98%</span>
                    <span className="ops-support-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none">
                        <circle cx={9} cy={9} r={3} />
                        <path d="M4 18c0-2.2 2.2-4 5-4s5 1.8 5 4" />
                        <circle cx={17} cy={10} r={2} />
                        <path d="M14.5 18c.3-1.6 1.8-2.8 3.5-2.8 1 0 1.9.4 2.5 1.1" />
                      </svg>
                    </span>
                  </div>
                  <h4>Repeat Buyers</h4>
                  <p>Stable product output keeps business clients consistent.</p>
                </article>
                <article className="ops-support-item reveal">
                  <div className="ops-support-head">
                    <span>20k+</span>
                    <span className="ops-support-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none">
                        <path d="M4 8l8-4 8 4-8 4z" />
                        <path d="M4 8v8l8 4 8-4V8" />
                        <path d="M12 12v8" />
                      </svg>
                    </span>
                  </div>
                  <h4>Orders Delivered</h4>
                  <p>Customer orders completed across recurring festive and daily cycles.</p>
                </article>
                <article className="ops-support-item reveal">
                  <div className="ops-support-head">
                    <span>WA</span>
                    <span className="ops-support-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none">
                        <path d="M20 11.5c0 4.7-3.8 8.5-8.5 8.5-1.4 0-2.7-.3-3.9-.9L4 20l1-3.4c-.7-1.5-1-3.2-1-4.9C4 6.9 7.9 3 12.7 3 17.5 3 20 6.8 20 11.5z" />
                        <path d="M9 10.5c0 1.6 3 4.5 4.5 4.5.7 0 1.2-.3 1.7-.8" />
                      </svg>
                    </span>
                  </div>
                  <h4>Support Desk</h4>
                  <p>Dedicated WhatsApp coordination for stock, pricing, and tracking.</p>
                </article>
              </div>
              <div className="ops-note reveal">
                <p>Standard response time for confirmed inquiries: within 24 hours.</p>
                <a className="btn btn-soft" href="/contact">Get Order Details</a>
              </div>
            </div>
          </section>
          <section className="reviews-cta-section">
            <div className="container">
              <header className="section-head reveal">
                <div>
                  <h2>Buyer Reviews</h2>
                  <p>Feedback from recent customer orders.</p>
                </div>
                <span className="pill">Real Responses</span>
              </header>
              <div className="reviews-slider reveal" data-review-slider aria-label="Buyer reviews slider">
                <button className="review-arrow" data-review-prev type="button" aria-label="Previous review">â€¹</button>
                <div className="review-viewport">
                  <div className="review-track" data-review-track>
                    <div className="review-slide review-page" data-review-slide>
                      <article className="quote-card">
                        <p>"The blend is very smooth and the cone does not clog. We have already placed a repeat order."</p>
                        <strong>Hina Cosmetics Store</strong>
                      </article>
                      <article className="quote-card">
                        <p>"The packaging is professional and gives customers a gift-ready presentation."</p>
                        <strong>Mahnoor Gift Studio</strong>
                      </article>
                      <article className="quote-card">
                        <p>"Order updates were clear throughout, and delivery was exactly on schedule."</p>
                        <strong>Ayesha, Karachi</strong>
                      </article>
                    </div>
                    <div className="review-slide review-page" data-review-slide>
                      <article className="quote-card">
                        <p>"Cone texture is highly stable, and client feedback remains consistently positive."</p>
                        <strong>Noor Beauty Corner</strong>
                      </article>
                      <article className="quote-card">
                        <p>"Pricing and dispatch updates are always clear, which makes order planning easier."</p>
                        <strong>Fiza Mehndi Studio</strong>
                      </article>
                      <article className="quote-card">
                        <p>"Product performance remains consistent even on event days, which is why we place repeat orders."</p>
                        <strong>Rida Event Desk</strong>
                      </article>
                    </div>
                  </div>
                </div>
                <button className="review-arrow" data-review-next type="button" aria-label="Next review">â€º</button>
                <div className="review-dots" data-review-dots />
              </div>
              <div className="catalog-cta reveal">
                <div className="catalog-cta__inner">
                  <div className="catalog-cta__copy">
                    <p className="catalog-cta__kicker">Fast WhatsApp Assistance</p>
                    <h3>Get Latest Product Catalog In One Message</h3>
                    <p>We share the latest product list, updated pricing, and delivery details promptly on WhatsApp.</p>
                  </div>
                  <div className="catalog-cta__actions">
                    <a className="btn btn-main" href="https://wa.me/923108501715?text=Hello%20Rang%20E%20Henna%20Team%2C%20please%20share%20the%20full%20catalog%20and%20latest%20rates.">Request Catalog Now</a>
                    <a className="btn btn-soft" href="/products">View All Products</a>
                  </div>
                </div>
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


