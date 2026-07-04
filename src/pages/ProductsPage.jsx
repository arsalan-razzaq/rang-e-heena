import PageShell from "../components/PageShell";

export default function ProductsPage() {
  return (
    <PageShell
      pageId="products"
      title="Products | Rang E Henna"
      description="Browse Rang E Henna cones, bundles, and gift packs."
    >
      <div><div className="topbar">
          <div className="container">
            <span>Product Catalog</span>
            <span>Retail and event orders accepted with fast dispatch</span>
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
          <section className="catalog-hero">
            <div className="container catalog-hero__grid">
              <article className="catalog-hero__copy reveal">
                <span className="eyebrow"><i />Premium Catalog Experience</span>
                <h1 className="h1">Explore Every Product With Smart Filters And Fast Ordering</h1>
                <p>Bridal cones, daily-use blends, event bundles, and gift-ready packs are available in one place. Use search, filters, and sorting to shortlist exactly what you need.</p>
                <div className="catalog-hero__actions">
                  <a className="btn btn-main" href="#catalogFilters">Browse Products</a>
                  <a className="btn btn-soft" href="/contact">Talk To Team</a>
                </div>
                <div className="catalog-kpi-grid">
                  <article className="catalog-kpi"><strong>40+</strong><span>Catalog Variants</span></article>
                  <article className="catalog-kpi"><strong>24h</strong><span>Order Response</span></article>
                  <article className="catalog-kpi"><strong>98%</strong><span>Repeat Buyers</span></article>
                </div>
              </article>
              <aside className="catalog-hero__panel reveal">
                <h2>Why Buyers Prefer This Catalog</h2>
                <ul className="catalog-panel-list">
                  <li>Quick product search by name and use-case.</li>
                  <li>Category + price filtering for faster shortlisting.</li>
                  <li>Direct WhatsApp ordering from each product card.</li>
                  <li>Designed for both personal and event-scale buyers.</li>
                </ul>
                <div className="catalog-panel-foot">
                  <span>Need bulk pricing?</span>
                  <a href="/contact">Request wholesale slabs</a>
                </div>
              </aside>
            </div>
          </section>
          <section id="catalogFilters" className="catalog-section">
            <div className="container">
              <header className="section-head reveal">
                <div>
                  <h2>Complete Product Catalog</h2>
                  <p>Use the filters, compare cards, and place direct orders for your preferred products.</p>
                </div>
                <span className="pill">Smart Catalog</span>
              </header>
              <div className="catalog-filter-shell reveal">
                <div className="catalog-search">
                  <label htmlFor="catalogSearch">Search Product</label>
                  <input id="catalogSearch" type="search" placeholder="Type product name (e.g. Bridal, Gift, Daily)" />
                </div>
                <div className="catalog-selects">
                  <div className="catalog-field">
                    <label htmlFor="priceFilter">Price Range</label>
                    <select id="priceFilter">
                      <option value="all">All Prices</option>
                      <option value="under-500">Under PKR 500</option>
                      <option value="500-1000">PKR 500 - PKR 1,000</option>
                      <option value="1000-5000">PKR 1,000 - PKR 5,000</option>
                      <option value="above-5000">Above PKR 5,000</option>
                    </select>
                  </div>
                  <div className="catalog-field">
                    <label htmlFor="sortFilter">Sort By</label>
                    <select id="sortFilter">
                      <option value="featured">Featured</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                      <option value="name-asc">Name: A to Z</option>
                    </select>
                  </div>
                  <button id="clearFilters" className="btn btn-soft filter-reset" type="button">Reset Filters</button>
                </div>
                <div className="filters" role="tablist" aria-label="Product category filters">
                  <button className="filter active" type="button" data-filter="all">All Products</button>
                  <button className="filter" type="button" data-filter="bridal">Bridal</button>
                  <button className="filter" type="button" data-filter="daily">Daily Use</button>
                  <button className="filter" type="button" data-filter="bundle">Bundles</button>
                  <button className="filter" type="button" data-filter="gift">Gift Packs</button>
                </div>
              </div>
              <div className="catalog-results-bar reveal">
                <p id="resultsCount" className="catalog-results-count">Showing 14 products</p>
                <p className="catalog-results-note">Tip: Click any card to open its product details page.</p>
              </div>
              <div className="grid-4 catalog-grid" data-product-grid>
                <article className="product-card best-card reveal" data-product-card data-category="bridal" data-product="Signature Bridal Cone" data-price="PKR 650 / cone" data-price-value={650}>
                  <div className="card-img best-visual"><img src="/images/04.jpeg" alt="Signature Bridal Cone" /></div>
                  <div className="card-body">
                    <p className="best-kicker">Bridal Range</p>
                    <h3>Signature Bridal Cone</h3>
                    <p className="best-copy">Fine-tip cone with smooth release for clean bridal motifs and darker final tone.</p>
                    <div className="best-specs"><span>Fresh Batch</span><span>Fast Dispatch</span></div>
                    <div className="best-footer"><span className="price">PKR 650</span><span className="best-cta">Open Details<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7" /><path d="M9 7h8v8" /></svg></span></div>
                  </div>
                </article>
                <article className="product-card best-card reveal" data-product-card data-category="bridal" data-product="Royal Bridal Cone" data-price="PKR 690 / cone" data-price-value={690}>
                  <div className="card-img best-visual"><img src="/images/03.jpeg" alt="Royal Bridal Cone" /></div>
                  <div className="card-body">
                    <p className="best-kicker">Bridal Range</p>
                    <h3>Royal Bridal Cone</h3>
                    <p className="best-copy">High pigment blend with controlled flow for detailed bridal and engagement work.</p>
                    <div className="best-specs"><span>Fresh Batch</span><span>Fast Dispatch</span></div>
                    <div className="best-footer"><span className="price">PKR 690</span><span className="best-cta">Open Details<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7" /><path d="M9 7h8v8" /></svg></span></div>
                  </div>
                </article>
                <article className="product-card best-card reveal" data-product-card data-category="bridal" data-product="Velvet Dark Cone" data-price="PKR 740 / cone" data-price-value={740}>
                  <div className="card-img best-visual"><img src="/images/02.jpeg" alt="Velvet Dark Cone" /></div>
                  <div className="card-body">
                    <p className="best-kicker">Bridal Range</p>
                    <h3>Velvet Dark Cone</h3>
                    <p className="best-copy">Dense tone formula preferred by artists for rich bridal finishing and sharp lines.</p>
                    <div className="best-specs"><span>Fresh Batch</span><span>Fast Dispatch</span></div>
                    <div className="best-footer"><span className="price">PKR 740</span><span className="best-cta">Open Details<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7" /><path d="M9 7h8v8" /></svg></span></div>
                  </div>
                </article>
                <article className="product-card best-card reveal" data-product-card data-category="bridal" data-product="Artist Pro Blend Cone" data-price="PKR 820 / cone" data-price-value={820}>
                  <div className="card-img best-visual"><img src="/images/01.jpeg" alt="Artist Pro Blend Cone" /></div>
                  <div className="card-body">
                    <p className="best-kicker">Bridal Range</p>
                    <h3>Artist Pro Blend Cone</h3>
                    <p className="best-copy">Pro-performance cone for continuous detail sessions and steady pressure response.</p>
                    <div className="best-specs"><span>Fresh Batch</span><span>Fast Dispatch</span></div>
                    <div className="best-footer"><span className="price">PKR 820</span><span className="best-cta">Open Details<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7" /><path d="M9 7h8v8" /></svg></span></div>
                  </div>
                </article>
                <article className="product-card best-card reveal" data-product-card data-category="daily" data-product="Classic Daily Cone" data-price="PKR 390 / cone" data-price-value={390}>
                  <div className="card-img best-visual"><img src="/images/01.jpeg" alt="Classic Daily Cone" /></div>
                  <div className="card-body">
                    <p className="best-kicker">Daily Use Range</p>
                    <h3>Classic Daily Cone</h3>
                    <p className="best-copy">Simple, reliable cone for routine home use, student practice, and quick patterns.</p>
                    <div className="best-specs"><span>Fresh Batch</span><span>Fast Dispatch</span></div>
                    <div className="best-footer"><span className="price">PKR 390</span><span className="best-cta">Open Details<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7" /><path d="M9 7h8v8" /></svg></span></div>
                  </div>
                </article>
                <article className="product-card best-card reveal" data-product-card data-category="daily" data-product="Soft Flow Cone" data-price="PKR 430 / cone" data-price-value={430}>
                  <div className="card-img best-visual"><img src="/images/02.jpeg" alt="Soft Flow Cone" /></div>
                  <div className="card-body">
                    <p className="best-kicker">Daily Use Range</p>
                    <h3>Soft Flow Cone</h3>
                    <p className="best-copy">Light texture cone for smoother strokes and cleaner beginner-level designs.</p>
                    <div className="best-specs"><span>Fresh Batch</span><span>Fast Dispatch</span></div>
                    <div className="best-footer"><span className="price">PKR 430</span><span className="best-cta">Open Details<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7" /><path d="M9 7h8v8" /></svg></span></div>
                  </div>
                </article>
                <article className="product-card best-card reveal" data-product-card data-category="daily" data-product="Quick Dry Student Cone" data-price="PKR 360 / cone" data-price-value={360}>
                  <div className="card-img best-visual"><img src="/images/03.jpeg" alt="Quick Dry Student Cone" /></div>
                  <div className="card-body">
                    <p className="best-kicker">Daily Use Range</p>
                    <h3>Quick Dry Student Cone</h3>
                    <p className="best-copy">Budget-friendly cone for daily learners who need faster dry-down and easy control.</p>
                    <div className="best-specs"><span>Fresh Batch</span><span>Fast Dispatch</span></div>
                    <div className="best-footer"><span className="price">PKR 360</span><span className="best-cta">Open Details<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7" /><path d="M9 7h8v8" /></svg></span></div>
                  </div>
                </article>
                <article className="product-card best-card reveal" data-product-card data-category="daily" data-product="Event Practice Cone" data-price="PKR 470 / cone" data-price-value={470}>
                  <div className="card-img best-visual"><img src="/images/04.jpeg" alt="Event Practice Cone" /></div>
                  <div className="card-body">
                    <p className="best-kicker">Daily Use Range</p>
                    <h3>Event Practice Cone</h3>
                    <p className="best-copy">Designed for rehearsals before events, with stable release and easy pattern training.</p>
                    <div className="best-specs"><span>Fresh Batch</span><span>Fast Dispatch</span></div>
                    <div className="best-footer"><span className="price">PKR 470</span><span className="best-cta">Open Details<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7" /><path d="M9 7h8v8" /></svg></span></div>
                  </div>
                </article>
                <article className="product-card best-card reveal" data-product-card data-category="bundle" data-product="Festive Family Pack" data-price="PKR 3,400 / set" data-price-value={3400}>
                  <div className="card-img best-visual"><img src="/images/01.jpeg" alt="Festive Family Pack" /></div>
                  <div className="card-body">
                    <p className="best-kicker">Bundle Range</p>
                    <h3>Festive Family Pack</h3>
                    <p className="best-copy">Set of 6 cones for Eid nights, family functions, and multiple-user convenience.</p>
                    <div className="best-specs"><span>Fresh Batch</span><span>Fast Dispatch</span></div>
                    <div className="best-footer"><span className="price">PKR 3,400</span><span className="best-cta">Open Details<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7" /><path d="M9 7h8v8" /></svg></span></div>
                  </div>
                </article>
                <article className="product-card best-card reveal" data-product-card data-category="bundle" data-product="Event Stall Pack" data-price="PKR 6,500 / set" data-price-value={6500}>
                  <div className="card-img best-visual"><img src="/images/04.jpeg" alt="Event Stall Pack" /></div>
                  <div className="card-body">
                    <p className="best-kicker">Bundle Range</p>
                    <h3>Event Stall Pack</h3>
                    <p className="best-copy">Set of 12 cones optimized for stall speed, consistency, and long event use.</p>
                    <div className="best-specs"><span>Fresh Batch</span><span>Fast Dispatch</span></div>
                    <div className="best-footer"><span className="price">PKR 6,500</span><span className="best-cta">Open Details<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7" /><path d="M9 7h8v8" /></svg></span></div>
                  </div>
                </article>
                <article className="product-card best-card reveal" data-product-card data-category="bundle" data-product="Salon Stock Pack" data-price="PKR 8,900 / stock pack" data-price-value={8900}>
                  <div className="card-img best-visual"><img src="/images/03.jpeg" alt="Salon Stock Pack" /></div>
                  <div className="card-body">
                    <p className="best-kicker">Bundle Range</p>
                    <h3>Salon Stock Pack</h3>
                    <p className="best-copy">Business-oriented multi-cone stock bundle for regular salon demand cycles.</p>
                    <div className="best-specs"><span>Fresh Batch</span><span>Fast Dispatch</span></div>
                    <div className="best-footer"><span className="price">PKR 8,900</span><span className="best-cta">Open Details<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7" /><path d="M9 7h8v8" /></svg></span></div>
                  </div>
                </article>
                <article className="product-card best-card reveal" data-product-card data-category="bundle" data-product="Wedding Counter Pack" data-price="PKR 12,500 / event pack" data-price-value={12500}>
                  <div className="card-img best-visual"><img src="/images/02.jpeg" alt="Wedding Counter Pack" /></div>
                  <div className="card-body">
                    <p className="best-kicker">Bundle Range</p>
                    <h3>Wedding Counter Pack</h3>
                    <p className="best-copy">Large event pack curated for wedding counters with heavy customer footfall.</p>
                    <div className="best-specs"><span>Fresh Batch</span><span>Fast Dispatch</span></div>
                    <div className="best-footer"><span className="price">PKR 12,500</span><span className="best-cta">Open Details<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7" /><path d="M9 7h8v8" /></svg></span></div>
                  </div>
                </article>
                <article className="product-card best-card reveal" data-product-card data-category="gift" data-product="Classic Gift Box" data-price="PKR 4,250 / box" data-price-value={4250}>
                  <div className="card-img best-visual"><img src="/images/03.jpeg" alt="Classic Gift Box" /></div>
                  <div className="card-body">
                    <p className="best-kicker">Gift Pack Range</p>
                    <h3>Classic Gift Box</h3>
                    <p className="best-copy">Premium ready-to-gift box with curated cones and elegant packaging finish.</p>
                    <div className="best-specs"><span>Fresh Batch</span><span>Fast Dispatch</span></div>
                    <div className="best-footer"><span className="price">PKR 4,250</span><span className="best-cta">Open Details<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7" /><path d="M9 7h8v8" /></svg></span></div>
                  </div>
                </article>
                <article className="product-card best-card reveal" data-product-card data-category="gift" data-product="Premium Gift Hamper" data-price="PKR 6,900 / hamper" data-price-value={6900}>
                  <div className="card-img best-visual"><img src="/images/02.jpeg" alt="Premium Gift Hamper" /></div>
                  <div className="card-body">
                    <p className="best-kicker">Gift Pack Range</p>
                    <h3>Premium Gift Hamper</h3>
                    <p className="best-copy">Luxury gifting hamper built for festive launches, bridal gifting, and premium clients.</p>
                    <div className="best-specs"><span>Fresh Batch</span><span>Fast Dispatch</span></div>
                    <div className="best-footer"><span className="price">PKR 6,900</span><span className="best-cta">Open Details<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7" /><path d="M9 7h8v8" /></svg></span></div>
                  </div>
                </article>
              </div>
              <div id="catalogEmptyState" className="catalog-empty is-hidden">
                <h3>No products matched your filters</h3>
                <p className="best-copy">Adjust your search term or price range, or use Reset to view the full catalog again.</p>
              </div>
            </div>
          </section>
          <section className="catalog-journey">
            <div className="container">
              <header className="section-head reveal">
                <div>
                  <h2>How We Handle Every Order</h2>
                  <p>Short workflow for smooth ordering from selection to delivery update.</p>
                </div>
                <span className="pill">Order Path</span>
              </header>
              <div className="catalog-journey__rail">
                <article className="catalog-journey__item reveal">
                  <strong>01</strong>
                  <h3>Choose Products</h3>
                  <p className="best-copy">Use smart filters to shortlist exact items and set quantities.</p>
                </article>
                <article className="catalog-journey__item reveal">
                  <strong>02</strong>
                  <h3>Confirm On WhatsApp</h3>
                  <p className="best-copy">Pressing the order button automatically opens a message with product details.</p>
                </article>
                <article className="catalog-journey__item reveal">
                  <strong>03</strong>
                  <h3>Dispatch And Tracking</h3>
                  <p className="best-copy">After confirmation, packing, dispatch, and tracking updates are shared directly.</p>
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
                <p className="best-copy">Reliable henna products with stable blend quality for everyday buyers and business owners.</p>
              </div>
              <div>
                <h3>Quick Links</h3>
                <p className="best-copy"><a href="/">Home</a><br /><a href="/about">About</a><br /><a href="/contact">Contact</a></p>
              </div>
              <div>
                <h3>Contact</h3>
                <p className="best-copy">WhatsApp: +92 310 8501715<br />Email: info@rangehenna.com<br />Karachi, Pakistan</p>
              </div>
            </div>
            <div className="copy">
              <span>Copyright <span id="year" /> Rang E Henna. All rights reserved.</span>
              <span>Prices can vary by volume and city</span>
            </div>
          </div>
        </footer>
        <a id="floatWa" className="float-wa" href="#" aria-label="Order on WhatsApp"><svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M13.601 2.326A7.854 7.854 0 0 0 8.018 0C3.642 0 .079 3.563.079 7.942c0 1.4.366 2.773 1.06 3.983L0 16l4.191-1.1a7.9 7.9 0 0 0 3.826.977h.003c4.376 0 7.938-3.563 7.938-7.942a7.9 7.9 0 0 0-2.357-5.609M8.021 14.548h-.002a6.57 6.57 0 0 1-3.345-.92l-.24-.144-2.486.652.665-2.428-.156-.249a6.54 6.54 0 0 1-1.004-3.506c.001-3.627 2.957-6.579 6.588-6.579a6.56 6.56 0 0 1 4.666 1.936 6.56 6.56 0 0 1 1.928 4.674c-.001 3.627-2.957 6.578-6.588 6.578"/><path d="M11.815 10.588c-.198-.099-1.17-.578-1.353-.643-.182-.066-.315-.099-.448.099-.132.198-.513.643-.63.775-.116.132-.231.149-.429.05-.197-.1-.833-.307-1.588-.98-.588-.524-.985-1.17-1.1-1.367-.116-.198-.012-.305.087-.404.09-.089.198-.231.297-.347.1-.116.132-.198.198-.33.066-.132.033-.248-.017-.347-.05-.099-.448-1.08-.613-1.479-.161-.387-.324-.334-.448-.34q-.164-.007-.347-.008a.67.67 0 0 0-.479.223c-.165.178-.628.613-.628 1.495 0 .882.644 1.736.733 1.855.09.116 1.26 1.925 3.054 2.7.427.185.76.295 1.02.378.429.136.819.117 1.128.071.344-.051 1.058-.433 1.207-.85.149-.417.149-.775.116-.85-.033-.074-.182-.116-.38-.215"/></svg></a></div>
    </PageShell>
  );
}





