import { useState } from "react";
import { Link } from "react-router-dom";
import SafeImage from "./SafeImage";
import { formatPKR } from "../lib/format";

function getFallbackImage(index = 0) {
  const images = ["/images/01.jpeg", "/images/02.jpeg", "/images/03.jpeg", "/images/04.jpeg"];
  return images[index % images.length];
}

function getCardImage(images = [], index = 0) {
  const primary = images.find((image) => image?.is_primary && image?.image_url);
  if (primary?.image_url) {
    return primary.image_url;
  }

  if (images[0]?.image_url) {
    return images[0].image_url;
  }

  return getFallbackImage(index);
}

export default function ProductCard({ product, tag, kicker, index = 0, mobileList = false }) {
  const [expanded, setExpanded] = useState(false);
  const image = getCardImage(product?.images || [], index);
  const price = Number(product?.final_price ?? product?.price ?? 0);
  const cardClass = mobileList ? "product-card best-card mobile-list-card" : "product-card best-card";
  const detailsPath = `/products/${product.id}`;
  const description = product.description || "Premium blend prepared with stable texture and smooth flow.";
  const canExpand = description.length > 105;

  return (
    <article className={cardClass}>
      <Link className="best-visual-link" to={detailsPath} aria-label={`View ${product.name} details`}>
        <div className="best-visual">
          <SafeImage src={image} alt={product.name} index={index} />
          <span className="best-tag">{tag || "Top Pick"}</span>
        </div>
      </Link>
      <div className="card-body">
        <p className="best-kicker">{kicker || product?.category?.name || "Signature Collection"}</p>
        <h3>
          <Link className="product-title-link" to={detailsPath}>
            {product.name}
          </Link>
        </h3>
        <div className="best-copy-wrap">
          <p className={`best-copy ${expanded ? "is-expanded" : ""}`}>{description}</p>
          {canExpand && (
            <button
              className="read-more-btn"
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
            >
              {expanded ? "Show Less" : "Read More"}
            </button>
          )}
        </div>
        <div className="best-specs">
          <span>{product?.brand?.name || "Premium Blend"}</span>
          <span>Stock: {product?.stock_quantity ?? 0}</span>
        </div>
        <div className="best-footer">
          <span className="price">{formatPKR(price)}</span>
          <Link className="best-cta" to={detailsPath}>
            Open Details
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M7 17L17 7" />
              <path d="M9 7h8v8" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
}
