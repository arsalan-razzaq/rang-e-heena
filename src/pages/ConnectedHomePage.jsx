import { useEffect, useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import { ProductGridSkeleton } from "../components/Skeletons";
import SiteLayout from "../components/site/SiteLayout";
import { getPublicProducts } from "../api/catalogApi";

const TAGS = [
  "Bridal Choice",
  "Pro Bridal",
  "Top Bundle",
  "Event Favorite",
  "Daily Pick",
  "Smooth Cone",
  "Premium Gift",
  "Luxury Gift",
];

export default function ConnectedHomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function load() {
      setLoading(true);
      setError("");

      try {
        const response = await getPublicProducts({ per_page: 8, sort: "latest" });
        if (!ignore) {
          setProducts(response.items);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || "Unable to load products.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, []);

  const items = useMemo(() => products.slice(0, 8), [products]);

  return (
    <SiteLayout
      pageId="home"
      title="Rang E Henna | Premium Henna Products"
      description="Rang E Henna premium cones, bridal blends, and gift packs for events and daily use."
      topbarLeft="Premium Henna Products | Retail Supply"
      topbarRight="Same-day dispatch for confirmed orders"
    >
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <article className="hero-copy reveal">
              <span className="eyebrow"><i />Clean Blend, Rich Color, Fast Shipping</span>
              <h1>Henna Products That Sell Well And Stain Beautifully</h1>
              <p>Rang E Henna provides ready-to-sell cones, bridal blends, and curated gift packs with consistent quality. Browse catalog with backend sync and local fallback support.</p>
              <div className="hero-actions">
                <a className="btn btn-main" href="/products">Shop Products</a>
                <a className="btn btn-soft" href="/contact">Order Process</a>
              </div>
              <div className="stats">
                <div className="stat"><strong>{items.length || "8"}+</strong><span>Live Products</span></div>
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
              <p>Products shown in same home card style with stable loading and fallback data.</p>
            </div>
            <span className="pill">Top Rated Picks</span>
          </header>

          {loading && <ProductGridSkeleton count={8} />}
          {error && <div className="card">{error}</div>}

          {!loading && !error && (
            <div className="grid-4 best-grid">
              {items.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={index}
                  tag={TAGS[index % TAGS.length]}
                  kicker={product?.category?.name || "Signature Collection"}
                  mobileList={index >= 2 && index <= 6}
                />
              ))}
            </div>
          )}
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
            <button className="review-arrow" data-review-prev type="button" aria-label="Previous review">&lt;</button>
            <div className="review-viewport">
              <div className="review-track" data-review-track>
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
              </div>
            </div>
            <button className="review-arrow" data-review-next type="button" aria-label="Next review">&gt;</button>
            <div className="review-dots" data-review-dots />
          </div>
        </div>
      </section>

      <section className="catalog-cta">
        <div className="container">
          <div className="catalog-cta__inner reveal">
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
      </section>
    </SiteLayout>
  );
}


