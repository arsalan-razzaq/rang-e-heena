import PageShell from "../components/PageShell";
import FooterSocialLinks from "../components/site/FooterSocialLinks";

export default function AboutPage() {
  return (
    <PageShell
      pageId="about"
      title="About Us | Rang E Henna"
      description="Learn about Rang E Henna quality process, sourcing, and product standards."
    >
      <div><div className="topbar">
          <div className="container">
            <span>About Rang E Henna</span>
            <span>Product quality first, always</span>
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
          <section className="about-hero">
            <div className="container split about-hero-grid">
              <article className="card reveal about-hero-copy">
                <span className="eyebrow"><i />Who We Are</span>
                <h1 className="h1">Built For People Who Need Reliable Henna Products</h1>
                <p>Rang E Henna started with one goal: provide market-ready henna products that perform consistently. We serve individual customers and event buyers who need dependable quality and clear communication.</p>
                <p>Maintaining blend consistency, secure packaging, and responsive support for every order is our core policy.</p>
              </article>
              <figure className="gallery-img reveal about-hero-media">
                <img src="/images/04.jpeg" alt="Rang E Henna product environment" />
              </figure>
            </div>
          </section>

          <section className="about-quality">
            <div className="container">
              <header className="section-head reveal">
                <div>
                  <h2>How We Maintain Quality</h2>
                  <p>Every batch goes through a practical quality checkpoint before dispatch.</p>
                </div>
                <span className="pill">Quality Workflow</span>
              </header>
              <div className="timeline about-quality-timeline">
                <div className="step reveal"><strong>Step 01 - Blend Check</strong><p>Texture, smoothness, and flow are tested to reduce tip block issues during use.</p></div>
                <div className="step reveal"><strong>Step 02 - Color Performance</strong><p>Selected samples are monitored for stain depth and color maturity over time.</p></div>
                <div className="step reveal"><strong>Step 03 - Packaging Validation</strong><p>Retail and bulk packs are sealed and labeled for safer transit and shelf display.</p></div>
                <div className="step reveal"><strong>Step 04 - Dispatch Confirmation</strong><p>Before shipping, the team rechecks quantity and share updates directly on WhatsApp.</p></div>
              </div>
            </div>
          </section>

          <section className="about-values">
            <div className="container">
              <header className="section-head reveal">
                <div>
                  <h2>Brand Values</h2>
                  <p>Simple standards that make long-term customer relationships possible.</p>
                </div>
                <span className="pill">What We Stand For</span>
              </header>
              <div className="grid-3 about-values-grid">
                <article className="info-card reveal">
                  <h3>Consistency</h3>
                  <p>Same product behavior across repeat purchases so customers can trust the result.</p>
                </article>
                <article className="info-card reveal">
                  <h3>Clarity</h3>
                  <p>Straightforward pricing, stock updates, and no confusing order process.</p>
                </article>
                <article className="info-card reveal">
                  <h3>Partnership</h3>
                  <p>We support repeat buyers with responsive communication and reliable order handling.</p>
                </article>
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
                <p>Professional henna product brand focused on quality, clean packaging, and on-time dispatch.</p>
              </div>
              <div>
                <h3>Quick Links</h3>
                <p><a href="/">Home</a><br /><a href="/products">Products</a><br /><a href="/contact">Contact</a></p>
              </div>
              <div>
                <h3>Contact</h3>
                <p>WhatsApp: +92 310 8501715<br />Email: info@rangehenna.com<br />Karachi, Pakistan</p>
                <FooterSocialLinks />
              </div>
            </div>
            <div className="copy">
              <span>Copyright <span id="year" /> Rang E Henna. All rights reserved.</span>
              <span>Quality-driven product business</span>
            </div>
          </div>
        </footer>
        <a id="floatWa" className="float-wa" href="#" aria-label="Order on WhatsApp"><svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M13.601 2.326A7.854 7.854 0 0 0 8.018 0C3.642 0 .079 3.563.079 7.942c0 1.4.366 2.773 1.06 3.983L0 16l4.191-1.1a7.9 7.9 0 0 0 3.826.977h.003c4.376 0 7.938-3.563 7.938-7.942a7.9 7.9 0 0 0-2.357-5.609M8.021 14.548h-.002a6.57 6.57 0 0 1-3.345-.92l-.24-.144-2.486.652.665-2.428-.156-.249a6.54 6.54 0 0 1-1.004-3.506c.001-3.627 2.957-6.579 6.588-6.579a6.56 6.56 0 0 1 4.666 1.936 6.56 6.56 0 0 1 1.928 4.674c-.001 3.627-2.957 6.578-6.588 6.578"/><path d="M11.815 10.588c-.198-.099-1.17-.578-1.353-.643-.182-.066-.315-.099-.448.099-.132.198-.513.643-.63.775-.116.132-.231.149-.429.05-.197-.1-.833-.307-1.588-.98-.588-.524-.985-1.17-1.1-1.367-.116-.198-.012-.305.087-.404.09-.089.198-.231.297-.347.1-.116.132-.198.198-.33.066-.132.033-.248-.017-.347-.05-.099-.448-1.08-.613-1.479-.161-.387-.324-.334-.448-.34q-.164-.007-.347-.008a.67.67 0 0 0-.479.223c-.165.178-.628.613-.628 1.495 0 .882.644 1.736.733 1.855.09.116 1.26 1.925 3.054 2.7.427.185.76.295 1.02.378.429.136.819.117 1.128.071.344-.051 1.058-.433 1.207-.85.149-.417.149-.775.116-.85-.033-.074-.182-.116-.38-.215"/></svg></a></div>
    </PageShell>
  );
}



