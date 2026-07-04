export function initSiteInteractions() {
  var WHATSAPP_NUMBER = "923108501715";
  var menuBtn = document.getElementById("menuBtn");
  var mobileMenu = document.getElementById("mobileMenu");
  var yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", function () {
      var isOpen = mobileMenu.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    Array.prototype.forEach.call(mobileMenu.querySelectorAll("a"), function (link) {
      link.addEventListener("click", function () {
        mobileMenu.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    Array.prototype.forEach.call(revealEls, function (el, index) {
      el.style.transitionDelay = Math.min(index * 35, 240) + "ms";
      observer.observe(el);
    });
  } else {
    Array.prototype.forEach.call(revealEls, function (el) {
      el.classList.add("show");
    });
  }

  function initReviewSlider() {
    var slider = document.querySelector("[data-review-slider]");
    if (!slider) {
      return;
    }

    var track = slider.querySelector("[data-review-track]");
    var slides = slider.querySelectorAll("[data-review-slide]");
    var prevBtn = slider.querySelector("[data-review-prev]");
    var nextBtn = slider.querySelector("[data-review-next]");
    var dotsWrap = slider.querySelector("[data-review-dots]");

    if (!track || !slides.length) {
      return;
    }

    var total = slides.length;
    var currentIndex = 0;
    var autoDelay = 4600;
    var autoTimer = null;
    var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function updateDots() {
      if (!dotsWrap) {
        return;
      }

      var dots = dotsWrap.querySelectorAll(".review-dot");
      Array.prototype.forEach.call(dots, function (dot, index) {
        var isActive = index === currentIndex;
        dot.classList.toggle("active", isActive);
        dot.setAttribute("aria-current", isActive ? "true" : "false");
      });
    }

    function render(animate) {
      if (animate === false) {
        track.style.transition = "none";
      } else {
        track.style.transition = "transform 560ms cubic-bezier(0.2, 0.8, 0.2, 1)";
      }

      track.style.transform = "translateX(-" + String(currentIndex * 100) + "%)";
      updateDots();
    }

    function goTo(index, animate) {
      currentIndex = (index + total) % total;
      render(animate);
    }

    function buildDots() {
      if (!dotsWrap) {
        return;
      }

      dotsWrap.innerHTML = "";
      Array.prototype.forEach.call(slides, function (_, index) {
        var dot = document.createElement("button");
        dot.type = "button";
        dot.className = "review-dot";
        dot.setAttribute("aria-label", "Go to review set " + String(index + 1));
        dot.addEventListener("click", function () {
          goTo(index);
        });
        dotsWrap.appendChild(dot);
      });
    }

    function stopAuto() {
      if (autoTimer) {
        window.clearInterval(autoTimer);
        autoTimer = null;
      }
    }

    function startAuto() {
      if (reducedMotion || total < 2 || autoTimer) {
        return;
      }

      autoTimer = window.setInterval(function () {
        goTo(currentIndex + 1);
      }, autoDelay);
    }

    if (total < 2) {
      if (prevBtn) {
        prevBtn.hidden = true;
      }
      if (nextBtn) {
        nextBtn.hidden = true;
      }
      if (dotsWrap) {
        dotsWrap.hidden = true;
      }
      render(false);
      return;
    }

    buildDots();
    render(false);
    startAuto();

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        goTo(currentIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        goTo(currentIndex + 1);
      });
    }

    slider.setAttribute("tabindex", "0");
    slider.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goTo(currentIndex - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goTo(currentIndex + 1);
      }
    });

    slider.addEventListener("mouseenter", stopAuto);
    slider.addEventListener("mouseleave", startAuto);
    slider.addEventListener("focusin", stopAuto);
    slider.addEventListener("focusout", function (event) {
      if (!slider.contains(event.relatedTarget)) {
        startAuto();
      }
    });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        stopAuto();
      } else {
        startAuto();
      }
    });
  }

  function parseQty(value) {
    var qty = parseInt(value, 10);
    if (isNaN(qty) || qty < 1) {
      return 1;
    }
    return qty;
  }

  function buildMessage(product, qty, price, extra) {
    var lines = [
      "Hello Rang E Henna Team,",
      "",
      "I would like to place an order:",
      "Product: " + product,
      "Quantity: " + qty,
    ];

    if (price) {
      lines.push("Price: " + price);
    }

    if (extra) {
      lines.push(extra);
    }

    lines.push("", "Please share the delivery details. Thank you.");
    return lines.join("\n");
  }

  function openWhatsApp(message) {
    var link = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
    window.open(link, "_blank", "noopener");
  }

  var bestSellerDetails = {
    "signature-bridal": {
      badge: "Bridal",
      name: "Signature Bridal Cone",
      description: "Artist-grade bridal cone with ultra-fine tip control, smooth release, and deeper bridal stain.",
      price: "PKR 650",
      unit: "Per Cone",
      image: "images/04.jpeg",
      imageAlt: "Signature Bridal Cone",
      highlights: [
        "Ultra-fine tip for intricate motifs.",
        "Balanced texture for uninterrupted flow.",
        "Preferred for premium bridal detailing."
      ],
      includesText: "Each cone is packed fresh with batch labeling for consistent order quality.",
      includes: [
        "1 premium bridal cone",
        "Freshness and batch label",
        "Aftercare note"
      ],
      bestForText: "Ideal for bridal artists and event clients needing clean detail execution.",
      bestFor: [
        "Bridal henna shoots",
        "Detailed Arabic patterns",
        "Salon premium bookings"
      ]
    },
    "royal-bridal": {
      badge: "Bridal",
      name: "Royal Bridal Cone",
      description: "High-pigment bridal cone designed for dense motifs and stronger final tone in event work.",
      price: "PKR 690",
      unit: "Per Cone",
      image: "images/03.jpeg",
      imageAlt: "Royal Bridal Cone",
      highlights: [
        "Richer pigment concentration.",
        "Smooth pull for steady line control.",
        "Suitable for heavy bridal compositions."
      ],
      includesText: "Prepared in artist-focused batches with clean nozzle finishing and sealed wrapping.",
      includes: [
        "1 royal bridal cone",
        "Batch code label",
        "Storage instruction"
      ],
      bestForText: "Best for professional artists handling detailed bridal appointments.",
      bestFor: [
        "Bridal center pieces",
        "Dense floral motifs",
        "Premium event bookings"
      ]
    },
    "festive-pack": {
      badge: "Bundle",
      name: "Festive Pack (Set of 6)",
      description: "Value-focused event bundle prepared for family functions, Eid stalls, and high-use nights.",
      price: "PKR 3,400",
      unit: "Set of 6",
      image: "images/01.jpeg",
      imageAlt: "Festive Pack set",
      highlights: [
        "6 cones with matched texture profile.",
        "Reliable output across repeated applications.",
        "Compact event-ready arrangement."
      ],
      includesText: "Bundle packaging is organized for quick handling and easier event-time sorting.",
      includes: [
        "6 assorted-use cones",
        "Pack-level quality label",
        "Compact carton wrap"
      ],
      bestForText: "Best choice for families and small event teams needing volume with consistency.",
      bestFor: [
        "Eid nights",
        "Engagement events",
        "Home use with multiple users"
      ]
    },
    "event-stall-pack": {
      badge: "Bundle",
      name: "Event Stall Pack (12)",
      description: "Large event pack built for busy stalls requiring stable cone output throughout long hours.",
      price: "PKR 6,500",
      unit: "Set of 12",
      image: "images/04.jpeg",
      imageAlt: "Event Stall Pack",
      highlights: [
        "High-volume stall-ready set.",
        "Consistent mix for repeat service.",
        "Prepared for faster event-time service."
      ],
      includesText: "Large pack is batch-aligned and transit-packed for business-level handling.",
      includes: [
        "12 performance cones",
        "Bulk pack seal",
        "Event handling note"
      ],
      bestForText: "Designed for temporary stall teams handling continuous customer flow.",
      bestFor: [
        "Eid and festival stalls",
        "Crowded event counters",
        "High-traffic event setups"
      ]
    },
    "daily-use": {
      badge: "Everyday",
      name: "Daily Use Cone",
      description: "Quick-dry, beginner-friendly cone for routine use with predictable flow and simple handling.",
      price: "PKR 390",
      unit: "Per Cone",
      image: "images/02.jpeg",
      imageAlt: "Daily Use Cone",
      highlights: [
        "Comfortable for first-time users.",
        "Quick dry texture for home routines.",
        "Balanced pressure control."
      ],
      includesText: "Cone arrives ready-to-use with practical packaging and clear freshness marking.",
      includes: [
        "1 daily-use cone",
        "Basic handling guide",
        "Storage reminder card"
      ],
      bestForText: "Suitable for students, beginners, and regular home users.",
      bestFor: [
        "Practice sessions",
        "Simple festive designs",
        "Entry-level work"
      ]
    },
    "soft-flow": {
      badge: "Everyday",
      name: "Soft Flow Cone",
      description: "Light-texture cone with smoother paste movement for clean strokes and comfortable daily work.",
      price: "PKR 430",
      unit: "Per Cone",
      image: "images/01.jpeg",
      imageAlt: "Soft Flow Cone",
      highlights: [
        "Light blend for easier control.",
        "Cleaner pull for continuous patterns.",
        "Reliable for regular user routines."
      ],
      includesText: "Each cone is tuned for softer release and packed with freshness-safe wrapping.",
      includes: [
        "1 soft flow cone",
        "Freshness label",
        "Usage tip card"
      ],
      bestForText: "Recommended for users wanting smoother pressure response and cleaner beginner output.",
      bestFor: [
        "Daily home applications",
        "Beginner stylists",
        "Quick design work"
      ]
    },
    "gift-box-classic": {
      badge: "Gift Box",
      name: "Gift Box Classic",
      description: "Premium presentation box curated for gifting with polished packaging and shelf-ready appeal.",
      price: "PKR 4,250",
      unit: "Per Box",
      image: "images/03.jpeg",
      imageAlt: "Gift Box Classic",
      highlights: [
        "Curated gift-oriented arrangement.",
        "Presentation-ready premium box finish.",
        "Neat branding for clean unboxing."
      ],
      includesText: "Every box is curated for direct gifting without extra repacking.",
      includes: [
        "Premium gift box",
        "Curated cone set",
        "Branded thank-you card"
      ],
      bestForText: "Best for festive gifting and premium retail counters.",
      bestFor: [
        "Bridal side gifts",
        "Corporate gifting",
        "Premium festive orders"
      ]
    },
    "premium-gift-hamper": {
      badge: "Gift Box",
      name: "Premium Gift Hamper",
      description: "Luxury hamper for high-value festive gifting with enhanced visual finish and curated contents.",
      price: "PKR 6,900",
      unit: "Per Hamper",
      image: "images/02.jpeg",
      imageAlt: "Premium Gift Hamper",
      highlights: [
        "Luxury hamper presentation.",
        "Curated high-value packaging.",
        "Designed for premium buyers."
      ],
      includesText: "Hamper is assembled with detail-focused finishing and secure protective wrapping.",
      includes: [
        "Premium hamper box",
        "Curated cones and insert items",
        "Gift message card"
      ],
      bestForText: "Best for luxury festive orders and premium client gifting.",
      bestFor: [
        "Premium festive gifting",
        "High-value client orders",
        "Wedding gift packs"
      ]
    }
  };

  function fillList(target, items) {
    if (!target) {
      return;
    }

    target.innerHTML = "";
    Array.prototype.forEach.call(items || [], function (item) {
      var li = document.createElement("li");
      li.textContent = item;
      target.appendChild(li);
    });
  }

  function createRelatedCard(itemKey, item) {
    return [
      '<article class="product-card related-card">',
      '<a class="related-link" href="product-detail.html?item=' + itemKey + '" aria-label="View ' + item.name + ' details">',
      '<div class="card-img"><img src="' + item.image + '" alt="' + item.imageAlt + '"></div>',
      '<div class="card-body">',
      '<span class="badge">' + item.badge + "</span>",
      "<h3>" + item.name + "</h3>",
      "<p>" + item.description + "</p>",
      '<div class="meta"><span class="price">' + item.price + "</span><span>" + item.unit + "</span></div>",
      "</div>",
      "</a>",
      "</article>"
    ].join("");
  }

  function initProductDetailPage() {
    if (document.body.getAttribute("data-page") !== "product-detail") {
      return;
    }

    var params = new URLSearchParams(window.location.search);
    var selectedKey = params.get("item") || "signature-bridal";
    var detail = bestSellerDetails[selectedKey] || bestSellerDetails["signature-bridal"];
    var normalizedKey = bestSellerDetails[selectedKey] ? selectedKey : "signature-bridal";

    var titleEl = document.getElementById("detailTitle");
    var descEl = document.getElementById("detailDescription");
    var priceEl = document.getElementById("detailPrice");
    var unitEl = document.getElementById("detailUnit");
    var imageEl = document.getElementById("detailImage");
    var badgeEl = document.getElementById("detailBadge");
    var includesTextEl = document.getElementById("detailIncludesText");
    var bestForTextEl = document.getElementById("detailBestForText");
    var detailOrderBtn = document.getElementById("detailOrderBtn");
    var detailQtyInput = document.getElementById("detailQty");
    var relatedProductsEl = document.getElementById("relatedProducts");

    if (titleEl) {
      titleEl.textContent = detail.name;
      document.title = detail.name + " | Rang E Henna";
    }
    if (descEl) {
      descEl.textContent = detail.description;
    }
    if (priceEl) {
      priceEl.textContent = detail.price;
    }
    if (unitEl) {
      unitEl.textContent = detail.unit;
    }
    if (imageEl) {
      imageEl.src = detail.image;
      imageEl.alt = detail.imageAlt;
    }
    if (badgeEl) {
      badgeEl.textContent = detail.badge;
    }
    if (includesTextEl) {
      includesTextEl.textContent = detail.includesText;
    }
    if (bestForTextEl) {
      bestForTextEl.textContent = detail.bestForText;
    }

    fillList(document.getElementById("detailHighlights"), detail.highlights);
    fillList(document.getElementById("detailIncludes"), detail.includes);
    fillList(document.getElementById("detailBestFor"), detail.bestFor);

    if (relatedProductsEl) {
      relatedProductsEl.innerHTML = "";
      Object.keys(bestSellerDetails).forEach(function (key) {
        if (key !== normalizedKey) {
          relatedProductsEl.insertAdjacentHTML("beforeend", createRelatedCard(key, bestSellerDetails[key]));
        }
      });
    }

    if (detailOrderBtn) {
      detailOrderBtn.addEventListener("click", function () {
        var qty = parseQty((detailQtyInput || {}).value || "1");
        if (detailQtyInput) {
          detailQtyInput.value = String(qty);
        }

        openWhatsApp(
          buildMessage(
            detail.name,
            qty,
            detail.price + " / " + detail.unit,
            "Source: Product details page"
          )
        );
      });
    }
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-order-button]"), function (button) {
    button.addEventListener("click", function () {
      var card = button.closest("[data-product-card]");
      var name = button.getAttribute("data-product") || "Rang E Henna Product";
      var price = button.getAttribute("data-price") || "";
      var qty = 1;

      if (card) {
        name = card.getAttribute("data-product") || name;
        price = card.getAttribute("data-price") || price;
        var qtyInput = card.querySelector("[data-qty]");
        if (qtyInput) {
          qty = parseQty(qtyInput.value);
          qtyInput.value = String(qty);
        }
      }

      openWhatsApp(buildMessage(name, qty, price));
    });
  });

  initProductDetailPage();
  initReviewSlider();

  var quickOrderForm = document.getElementById("quickOrderForm");
  if (quickOrderForm) {
    quickOrderForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = (document.getElementById("qName") || {}).value || "";
      var phone = (document.getElementById("qPhone") || {}).value || "";
      var city = (document.getElementById("qCity") || {}).value || "";
      var product = (document.getElementById("qProduct") || {}).value || "General Order";
      var qty = parseQty((document.getElementById("qQty") || {}).value || "1");
      var notes = (document.getElementById("qNotes") || {}).value || "";

      var extra = [
        "Customer: " + name,
        "Phone: " + phone,
        "City: " + city,
      ];

      if (notes.trim()) {
        extra.push("Notes: " + notes.trim());
      }

      openWhatsApp(buildMessage(product, qty, "", extra.join("\n")));
    });
  }

  var floatWa = document.getElementById("floatWa");
  if (floatWa) {
    floatWa.addEventListener("click", function (event) {
      event.preventDefault();
      openWhatsApp("Hello, I would like the full product catalog and latest rates.");
    });
  }

  function getCardPriceValue(card) {
    var raw = card.getAttribute("data-price-value");
    var directValue = parseInt(raw || "", 10);
    if (!isNaN(directValue)) {
      return directValue;
    }

    var fallback = (card.getAttribute("data-price") || "").replace(/[^\d]/g, "");
    var parsed = parseInt(fallback, 10);
    return isNaN(parsed) ? 0 : parsed;
  }

  function initProductFilters() {
    if (document.body.getAttribute("data-page") !== "products") {
      return;
    }

    var grid = document.querySelector("[data-product-grid]");
    if (!grid) {
      return;
    }

    var cards = Array.prototype.slice.call(grid.querySelectorAll("[data-product-card]"));
    var featuredOrder = cards.slice();
    var filters = document.querySelectorAll("[data-filter]");
    var searchInput = document.getElementById("catalogSearch");
    var priceFilter = document.getElementById("priceFilter");
    var sortFilter = document.getElementById("sortFilter");
    var clearFilters = document.getElementById("clearFilters");
    var resultsCount = document.getElementById("resultsCount");
    var emptyState = document.getElementById("catalogEmptyState");
    var activeCategory = "all";
    var productDetailMap = {
      "Signature Bridal Cone": { key: "signature-bridal", tag: "Bridal Choice" },
      "Royal Bridal Cone": { key: "royal-bridal", tag: "Pro Bridal" },
      "Velvet Dark Cone": { key: "royal-bridal", tag: "Bridal Classic" },
      "Artist Pro Blend Cone": { key: "signature-bridal", tag: "Artist Grade" },
      "Classic Daily Cone": { key: "daily-use", tag: "Daily Pick" },
      "Soft Flow Cone": { key: "soft-flow", tag: "Smooth Cone" },
      "Quick Dry Student Cone": { key: "daily-use", tag: "Student Choice" },
      "Event Practice Cone": { key: "soft-flow", tag: "Practice Pick" },
      "Festive Family Pack": { key: "festive-pack", tag: "Top Bundle" },
      "Event Stall Pack": { key: "event-stall-pack", tag: "Event Favorite" },
      "Salon Stock Pack": { key: "event-stall-pack", tag: "Business Pack" },
      "Wedding Counter Pack": { key: "event-stall-pack", tag: "Event Series Pro" },
      "Classic Gift Box": { key: "gift-box-classic", tag: "Premium Gift" },
      "Premium Gift Hamper": { key: "premium-gift-hamper", tag: "Luxury Gift" }
    };

    function getCardDetailConfig(card) {
      var name = card.getAttribute("data-product") || "";
      return productDetailMap[name] || { key: "signature-bridal", tag: "Top Pick" };
    }

    function openProductDetail(card) {
      var config = getCardDetailConfig(card);
      var nextUrl = "product-detail?item=" + encodeURIComponent(config.key);
      window.location.href = nextUrl;
    }

    function enhanceCards() {
      cards.forEach(function (card) {
        var visual = card.querySelector(".best-visual");
        var config = getCardDetailConfig(card);

        if (visual) {
          visual.setAttribute("data-best-tag", config.tag);
        }

        if (card.getAttribute("data-detail-bound") === "true") {
          return;
        }

        card.setAttribute("data-detail-bound", "true");
        card.setAttribute("tabindex", "0");
        card.setAttribute("role", "link");
        card.style.cursor = "pointer";

        card.addEventListener("click", function (event) {
          if (event.defaultPrevented) {
            return;
          }

          if (!(event.target instanceof Element)) {
            openProductDetail(card);
            return;
          }

          if (event.target.closest("a, button, input, select, textarea, label")) {
            return;
          }

          openProductDetail(card);
        });

        card.addEventListener("keydown", function (event) {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openProductDetail(card);
          }
        });
      });
    }

    function matchesPrice(card, range) {
      var price = getCardPriceValue(card);
      if (range === "under-500") {
        return price < 500;
      }
      if (range === "500-1000") {
        return price >= 500 && price <= 1000;
      }
      if (range === "1000-5000") {
        return price > 1000 && price <= 5000;
      }
      if (range === "above-5000") {
        return price > 5000;
      }
      return true;
    }

    function getFilteredCards() {
      var searchTerm = ((searchInput || {}).value || "").toLowerCase().trim();
      var selectedPrice = ((priceFilter || {}).value || "all").trim();

      return cards.filter(function (card) {
        var category = card.getAttribute("data-category") || "";
        var name = (card.getAttribute("data-product") || "").toLowerCase();
        var cardText = (card.textContent || "").toLowerCase();
        var categoryMatch = activeCategory === "all" || category === activeCategory;
        var searchMatch = !searchTerm || name.indexOf(searchTerm) !== -1 || cardText.indexOf(searchTerm) !== -1;
        var priceMatch = matchesPrice(card, selectedPrice);
        return categoryMatch && searchMatch && priceMatch;
      });
    }

    function sortCards(list) {
      var selectedSort = ((sortFilter || {}).value || "featured").trim();
      var sorted = list.slice();

      if (selectedSort === "price-asc") {
        sorted.sort(function (a, b) {
          return getCardPriceValue(a) - getCardPriceValue(b);
        });
        return sorted;
      }

      if (selectedSort === "price-desc") {
        sorted.sort(function (a, b) {
          return getCardPriceValue(b) - getCardPriceValue(a);
        });
        return sorted;
      }

      if (selectedSort === "name-asc") {
        sorted.sort(function (a, b) {
          var nameA = (a.getAttribute("data-product") || "").toLowerCase();
          var nameB = (b.getAttribute("data-product") || "").toLowerCase();
          return nameA.localeCompare(nameB);
        });
        return sorted;
      }

      return featuredOrder.filter(function (card) {
        return list.indexOf(card) !== -1;
      });
    }

    function renderFilteredCards() {
      var filtered = getFilteredCards();
      var arranged = sortCards(filtered);

      grid.innerHTML = "";
      cards.forEach(function (card) {
        card.classList.add("is-hidden");
      });

      arranged.forEach(function (card) {
        card.classList.remove("is-hidden");
        grid.appendChild(card);
      });

      if (resultsCount) {
        var suffix = filtered.length === 1 ? "product" : "products";
        resultsCount.textContent = "Showing " + String(filtered.length) + " " + suffix;
      }

      if (emptyState) {
        emptyState.classList.toggle("is-hidden", filtered.length > 0);
      }
    }

    function setActiveFilterButton(selectedCategory) {
      Array.prototype.forEach.call(filters, function (btn) {
        var isActive = btn.getAttribute("data-filter") === selectedCategory;
        btn.classList.toggle("active", isActive);
      });
    }

    Array.prototype.forEach.call(filters, function (filterBtn) {
      filterBtn.addEventListener("click", function () {
        activeCategory = filterBtn.getAttribute("data-filter") || "all";
        setActiveFilterButton(activeCategory);
        renderFilteredCards();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", renderFilteredCards);
    }

    if (priceFilter) {
      priceFilter.addEventListener("change", renderFilteredCards);
    }

    if (sortFilter) {
      sortFilter.addEventListener("change", renderFilteredCards);
    }

    if (clearFilters) {
      clearFilters.addEventListener("click", function () {
        activeCategory = "all";
        if (searchInput) {
          searchInput.value = "";
        }
        if (priceFilter) {
          priceFilter.value = "all";
        }
        if (sortFilter) {
          sortFilter.value = "featured";
        }
        setActiveFilterButton(activeCategory);
        renderFilteredCards();
      });
    }

    setActiveFilterButton(activeCategory);
    enhanceCards();
    renderFilteredCards();
  }

  initProductFilters();
}

