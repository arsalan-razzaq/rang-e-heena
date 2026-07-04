import { useEffect, useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import { ProductGridSkeleton } from "../components/Skeletons";
import UiIcon from "../components/UiIcon";
import SiteLayout from "../components/site/SiteLayout";
import { getPublicBrands, getPublicCategories, getPublicProducts } from "../api/catalogApi";
import { useAuth } from "../context/AuthContext";

export default function ConnectedProductsPage() {
  const { isCustomer } = useAuth();
  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState(null);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [filters, setFilters] = useState({
    search: "",
    category_id: "",
    brand_id: "",
    min_price: "",
    max_price: "",
    sort: "latest",
    page: 1,
  });

  useEffect(() => {
    let ignore = false;

    async function bootstrapFilters() {
      try {
        const [categoryList, brandList] = await Promise.all([
          getPublicCategories(),
          getPublicBrands(),
        ]);

        if (!ignore) {
          setCategories(categoryList);
          setBrands(brandList);
        }
      } catch {
        // Non-blocking in case category/brand API fails.
      }
    }

    bootstrapFilters();
    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    let ignore = false;

    async function loadProducts() {
      setLoading(true);
      setError("");

      try {
        const response = await getPublicProducts({
          search: filters.search,
          category_id: filters.category_id,
          brand_id: filters.brand_id,
          min_price: filters.min_price,
          max_price: filters.max_price,
          sort: filters.sort,
          per_page: 12,
          page: filters.page,
        });

        if (!ignore) {
          setProducts(response.items);
          setMeta(response.meta);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || "Unable to load products.");
          setProducts([]);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadProducts();
    return () => {
      ignore = true;
    };
  }, [filters]);

  const totalLabel = useMemo(() => {
    if (meta?.total !== undefined) {
      return `Showing ${meta.total} products`;
    }
    return `Showing ${products.length} products`;
  }, [meta, products.length]);

  const selectedCategory = useMemo(
    () => categories.find((entry) => String(entry.id) === String(filters.category_id)),
    [categories, filters.category_id]
  );

  const selectedBrand = useMemo(
    () => brands.find((entry) => String(entry.id) === String(filters.brand_id)),
    [brands, filters.brand_id]
  );

  const sortLabel = useMemo(() => {
    if (filters.sort === "price_low") return "Price: Low to High";
    if (filters.sort === "price_high") return "Price: High to Low";
    return "Latest";
  }, [filters.sort]);

  const activeFilterBadges = useMemo(() => {
    const badges = [];

    if (filters.search.trim()) {
      badges.push({ key: "search", label: `Search: ${filters.search.trim()}` });
    }
    if (filters.category_id) {
      badges.push({ key: "category_id", label: `Category: ${selectedCategory?.name || "Selected"}` });
    }
    if (filters.brand_id) {
      badges.push({ key: "brand_id", label: `Brand: ${selectedBrand?.name || "Selected"}` });
    }
    if (filters.min_price) {
      badges.push({ key: "min_price", label: `Min: PKR ${filters.min_price}` });
    }
    if (filters.max_price) {
      badges.push({ key: "max_price", label: `Max: PKR ${filters.max_price}` });
    }
    if (filters.sort !== "latest") {
      badges.push({ key: "sort", label: sortLabel });
    }

    return badges;
  }, [filters.search, filters.category_id, filters.brand_id, filters.min_price, filters.max_price, filters.sort, selectedCategory?.name, selectedBrand?.name, sortLabel]);

  const activeFilterCount = activeFilterBadges.length;

  function updateFilter(name, value) {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
      page: 1,
    }));
  }

  function resetFilters() {
    setFilters({
      search: "",
      category_id: "",
      brand_id: "",
      min_price: "",
      max_price: "",
      sort: "latest",
      page: 1,
    });
  }

  function clearSingleFilter(name) {
    if (name === "sort") {
      updateFilter("sort", "latest");
      return;
    }
    updateFilter(name, "");
  }

  return (
    <SiteLayout
      pageId="products-react"
      title="Products | Rang E Henna"
      description="Browse Rang E Henna cones, bundles, and gift packs."
      topbarLeft="Product Catalog"
      topbarRight="Retail and event orders accepted with fast dispatch"
    >
      <section className="catalog-hero">
        <div className="container catalog-hero__grid">
          <article className="catalog-hero__copy reveal">
            <span className="eyebrow"><i />Premium Catalog Experience</span>
            <h1 className="h1">Explore Every Product With Smart Filters And Fast Ordering</h1>
            <p>Products are loaded from the backend with a local fallback. Use search, filters, and sorting to shortlist exact requirements.</p>
            <div className="catalog-hero__actions">
              <a className="btn btn-main" href="#catalogFilters">Browse Products</a>
              <a className="btn btn-soft" href={isCustomer ? "/cart" : "/account/auth"}>
                {isCustomer ? "Open Cart" : "Login To Order"}
              </a>
            </div>
          </article>
          <aside className="catalog-hero__panel reveal">
            <h2>Catalog Data</h2>
            <ul className="catalog-panel-list">
              <li>Search by product name or SKU.</li>
              <li>Filter by category, brand, and price range.</li>
              <li>Sort by latest or price low/high.</li>
              <li>Pagination enabled for large catalog.</li>
            </ul>
          </aside>
        </div>
      </section>

      <section id="catalogFilters" className="catalog-section">
        <div className="container">
          <header className="section-head reveal">
            <div>
              <h2>Complete Product Catalog</h2>
              <p>Home design style cards with API + fallback support.</p>
            </div>
            <span className="pill">Smart Catalog</span>
          </header>

          <div className="catalog-filter-shell catalog-filter-shell-pro reveal">
            <div className="catalog-filter-head">
              <div className="catalog-filter-title">
                <h3><UiIcon name="list" />Smart Filters</h3>
                <p>Use search, category, brand, and price range filters to quickly shortlist exact products.</p>
              </div>
              <div className="catalog-filter-meta">
                <span className="catalog-filter-active-pill">
                  <UiIcon name="checkCircle" />
                  {activeFilterCount} active
                </span>
                <button className="btn btn-soft filter-reset" type="button" onClick={resetFilters}>
                  <UiIcon name="alertCircle" />Reset All
                </button>
              </div>
            </div>

            <div className="catalog-filter-grid">
              <div className="catalog-search catalog-field-full">
                <label htmlFor="catalogSearch"><UiIcon name="eye" />Search Product</label>
                <input
                  id="catalogSearch"
                  type="search"
                  placeholder="Type product name or SKU"
                  value={filters.search}
                  onChange={(event) => updateFilter("search", event.target.value)}
                />
              </div>

              <div className="catalog-field">
                <label htmlFor="categoryFilter"><UiIcon name="package" />Category</label>
                <select
                  id="categoryFilter"
                  value={filters.category_id}
                  onChange={(event) => updateFilter("category_id", event.target.value)}
                >
                  <option value="">All Categories</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>{category.name}</option>
                  ))}
                </select>
              </div>

              <div className="catalog-field">
                <label htmlFor="brandFilter"><UiIcon name="shield" />Brand</label>
                <select
                  id="brandFilter"
                  value={filters.brand_id}
                  onChange={(event) => updateFilter("brand_id", event.target.value)}
                >
                  <option value="">All Brands</option>
                  {brands.map((brand) => (
                    <option key={brand.id} value={brand.id}>{brand.name}</option>
                  ))}
                </select>
              </div>

              <div className="catalog-field">
                <label><UiIcon name="wallet" />Price Range</label>
                <div className="catalog-price-pair">
                  <input
                    id="minPriceFilter"
                    type="number"
                    min="0"
                    placeholder="Min"
                    value={filters.min_price}
                    onChange={(event) => updateFilter("min_price", event.target.value)}
                  />
                  <input
                    id="maxPriceFilter"
                    type="number"
                    min="0"
                    placeholder="Max"
                    value={filters.max_price}
                    onChange={(event) => updateFilter("max_price", event.target.value)}
                  />
                </div>
              </div>

              <div className="catalog-field">
                <label htmlFor="sortFilter"><UiIcon name="receipt" />Sort By</label>
                <select
                  id="sortFilter"
                  value={filters.sort}
                  onChange={(event) => updateFilter("sort", event.target.value)}
                >
                  <option value="latest">Latest</option>
                  <option value="price_low">Price: Low to High</option>
                  <option value="price_high">Price: High to Low</option>
                </select>
              </div>
            </div>

            {activeFilterCount > 0 && (
              <div className="catalog-active-filters">
                {activeFilterBadges.map((badge) => (
                  <button key={badge.key} type="button" className="catalog-active-chip" onClick={() => clearSingleFilter(badge.key)}>
                    <UiIcon name="checkCircle" />
                    <span>{badge.label}</span>
                    <UiIcon name="minus" />
                  </button>
                ))}
              </div>
            )}

            <div className="filters" role="tablist" aria-label="Catalog quick tips">
              <span className="filter active" role="status"><UiIcon name="package" />{products.length} loaded</span>
              <span className="filter" role="status"><UiIcon name="wallet" />Price sorted by {sortLabel}</span>
              <span className="filter" role="status"><UiIcon name="checkCircle" />Use chips to remove single filter</span>
            </div>
          </div>

          <div className="catalog-results-bar reveal">
            <p className="catalog-results-count">{totalLabel}</p>
            <p className="catalog-results-note">Click any card to open product details.</p>
          </div>

          {loading && <ProductGridSkeleton count={8} />}
          {error && <div className="card">{error}</div>}

          {!loading && !error && products.length > 0 && (
            <div className="grid-4 catalog-grid" data-product-grid>
              {products.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={index}
                  tag={product?.brand?.name || "Top Pick"}
                  kicker={product?.category?.name || "Signature Collection"}
                />
              ))}
            </div>
          )}

          {!loading && !error && products.length === 0 && (
            <div className="catalog-empty">
              <h3>No products matched your filters</h3>
              <p className="best-copy">Adjust your search term or range, or press Reset Filters.</p>
            </div>
          )}

          {meta && (
            <div className="admin-pagination">
              <button
                className="btn btn-soft"
                type="button"
                disabled={Number(meta.current_page || 1) <= 1}
                onClick={() => setFilters((prev) => ({ ...prev, page: Number(meta.current_page) - 1 }))}
              >
                Previous
              </button>
              <span>Page {meta.current_page || 1} / {meta.last_page || 1}</span>
              <button
                className="btn btn-soft"
                type="button"
                disabled={Number(meta.current_page || 1) >= Number(meta.last_page || 1)}
                onClick={() => setFilters((prev) => ({ ...prev, page: Number(meta.current_page) + 1 }))}
              >
                Next
              </button>
            </div>
          )}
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
    </SiteLayout>
  );
}


