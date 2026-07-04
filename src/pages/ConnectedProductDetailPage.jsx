import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import SafeImage from "../components/SafeImage";
import { DetailSkeleton } from "../components/Skeletons";
import SiteLayout from "../components/site/SiteLayout";
import { getPublicProduct, getPublicProducts } from "../api/catalogApi";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { formatPKR } from "../lib/format";

export default function ConnectedProductDetailPage() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, isCustomer } = useAuth();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);
  const [actionMsg, setActionMsg] = useState("");
  const [selectedImage, setSelectedImage] = useState("/images/04.jpeg");

  useEffect(() => {
    let ignore = false;

    async function load() {
      setLoading(true);
      setError("");

      try {
        const item = await getPublicProduct(productId);

        if (!item) {
          throw new Error("Product not found.");
        }

        const relatedResponse = await getPublicProducts({
          category_id: item?.category?.id,
          per_page: 4,
          sort: "latest",
        });

        if (!ignore) {
          setProduct(item);
          const primaryImage = item?.images?.find((imageEntry) => imageEntry?.is_primary)?.image_url;
          setSelectedImage(primaryImage || item?.images?.[0]?.image_url || "/images/04.jpeg");
          setRelated((relatedResponse.items || []).filter((entry) => entry.id !== item.id).slice(0, 4));
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || "Unable to load product details.");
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
  }, [productId]);

  const productImages = useMemo(() => {
    const images = [...(product?.images || [])].filter((entry) => entry?.image_url);
    if (images.length === 0) {
      return [{ image_url: "/images/04.jpeg", is_primary: true, id: "fallback" }];
    }

    images.sort((a, b) => {
      if (a?.is_primary && !b?.is_primary) {
        return -1;
      }
      if (!a?.is_primary && b?.is_primary) {
        return 1;
      }
      return Number(a?.sort_order ?? 0) - Number(b?.sort_order ?? 0);
    });

    return images;
  }, [product?.images]);

  const image = selectedImage || productImages[0]?.image_url || "/images/04.jpeg";
  const finalPrice = Number(product?.final_price ?? product?.price ?? 0);
  const originalPrice = Number(product?.price ?? 0);
  const stockQty = Number(product?.stock_quantity ?? 0);
  const hasDiscount = Number(product?.discount_price ?? 0) > 0 && finalPrice < originalPrice;
  const savingAmount = hasDiscount ? Math.max(originalPrice - finalPrice, 0) : 0;
  const canAddToCart = stockQty > 0;
  const stockTone = stockQty > 10 ? "in-stock" : stockQty > 0 ? "low-stock" : "out-of-stock";
  const stockLabel = stockQty > 10 ? "In Stock" : stockQty > 0 ? `Low Stock (${stockQty})` : "Out Of Stock";
  const actionTone = /added|success/i.test(actionMsg) ? "success" : "error";

  async function handleAddToCart() {
    if (!isAuthenticated) {
      navigate("/account/auth", { state: { from: `/products/${productId}` } });
      return;
    }

    if (!isCustomer) {
      setActionMsg("Only customer accounts can place orders.");
      return;
    }

    setAdding(true);
    setActionMsg("");

    try {
      await addItem(product.id, Math.max(1, Number(qty || 1)));
      setActionMsg("Added to cart successfully.");
    } catch (err) {
      setActionMsg(err.message || "Unable to add item to cart.");
    } finally {
      setAdding(false);
    }
  }

  return (
    <SiteLayout
      pageId="product-detail-react"
      title={`${product?.name || "Product Details"} | Rang E Henna`}
      description={product?.description || "Detailed product information for Rang E Henna best sellers."}
      topbarLeft="Best Seller Product Details"
      topbarRight="Complete specs, usage, and ordering info"
    >
      <section className="product-detail-shell">
        <div className="container">
          {loading && <DetailSkeleton />}
          {error && <div className="card">{error}</div>}

          {!loading && !error && product && (
            <>
              <header className="detail-head reveal">
                <a className="detail-crumb" href="/products">Catalog / Product Detail</a>
                <h1 className="detail-title">{product.name}</h1>
                <p className="detail-summary">{product.description || "Detailed product information."}</p>
              </header>

              <div className="detail-layout detail-layout-upgraded reveal">
                <div className="detail-gallery">
                  <figure className="detail-media detail-media-upgraded">
                    <SafeImage src={image} alt={product.name} index={Number(product?.id || 1)} />
                    <span className={`detail-stock-chip ${stockTone}`}>{stockLabel}</span>
                  </figure>
                  {productImages.length > 1 && (
                    <div className="detail-thumbs">
                      {productImages.map((entry, index) => (
                        <button
                          key={entry.id || `${entry.image_url}-${index}`}
                          className={`detail-thumb ${image === entry.image_url ? "active" : ""}`}
                          type="button"
                          onClick={() => setSelectedImage(entry.image_url)}
                          aria-label={`View product image ${index + 1}`}
                        >
                          <SafeImage src={entry.image_url} alt={`${product.name} ${index + 1}`} index={index} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <article className="detail-panel detail-panel-upgraded">
                  <div className="detail-badges-row">
                    <span className="badge">{product?.category?.name || "Product"}</span>
                    <span className="detail-badge-alt">{product?.brand?.name || "Rang E Henna"}</span>
                  </div>

                  <div className="detail-price-block">
                    <strong className="detail-price-main">{formatPKR(finalPrice)}</strong>
                    <div className="detail-price-secondary">
                      {hasDiscount ? (
                        <>
                          <span className="detail-original-price">{formatPKR(originalPrice)}</span>
                          <span className="detail-saving">Save {formatPKR(savingAmount)}</span>
                        </>
                      ) : (
                        <span>Per unit price</span>
                      )}
                    </div>
                  </div>

                  <p className="detail-panel-text">
                    {product.description || "Premium blend prepared with stable texture and smooth flow."}
                  </p>

                  <div className="detail-facts-grid">
                    <article className="detail-fact">
                      <label>SKU</label>
                      <strong>{product.sku || "-"}</strong>
                    </article>
                    <article className="detail-fact">
                      <label>Category</label>
                      <strong>{product?.category?.name || "-"}</strong>
                    </article>
                    <article className="detail-fact">
                      <label>Brand</label>
                      <strong>{product?.brand?.name || "-"}</strong>
                    </article>
                    <article className="detail-fact">
                      <label>Available Stock</label>
                      <strong>{stockQty}</strong>
                    </article>
                  </div>

                  <div className="detail-actions detail-actions-upgraded">
                    <div className="qty">
                      <label htmlFor="detailQty">Qty</label>
                      <input
                        id="detailQty"
                        type="number"
                        min={1}
                        max={Math.max(1, stockQty)}
                        value={qty}
                        onChange={(event) => setQty(event.target.value)}
                        disabled={!canAddToCart}
                      />
                    </div>
                    <button className="btn btn-main" type="button" onClick={handleAddToCart} disabled={adding || !canAddToCart}>
                      {!canAddToCart ? "Out Of Stock" : adding ? "Adding..." : "Add To Cart"}
                    </button>
                    <a className="btn btn-soft" href="/cart">Open Cart</a>
                  </div>
                  {actionMsg && <p className={`detail-action-msg ${actionTone}`}>{actionMsg}</p>}
                </article>
              </div>
            </>
          )}
        </div>
      </section>

      {!loading && !error && related.length > 0 && (
        <section className="detail-related-shell">
          <div className="container">
            <header className="section-head detail-related-head reveal">
              <div>
                <h2>More Best Sellers</h2>
                <p>Explore other top picks from the same collection.</p>
              </div>
            </header>
            <div className="grid-4 detail-related-grid">
              {related.map((entry, index) => (
                <ProductCard key={entry.id} product={entry} index={index} tag="Top Pick" />
              ))}
            </div>
          </div>
        </section>
      )}
    </SiteLayout>
  );
}

