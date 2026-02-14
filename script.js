/**
 * Amma Saree Kuchu — Boutique site
 * Product array, dynamic cards, modal + gallery, View More, nav, reveal.
 */

(function () {
  "use strict";

  var WHATSAPP_NUMBER = "919999999999";
  var INITIAL_DISPLAY = 6;
  var VIEW_MORE_COUNT = 3;

  /* Product data: each supports 1–4 images. Gallery renders from images[] dynamically. */
  var products = [
    {
      id: "1",
      title: "Silk Thread Tassel Set",
      price: "₹599",
      description: "Lustrous silk thread tassels in soft hues. Perfect for silk and kanjeevaram sarees.",
      previewText: "Silk thread tassels in soft hues",
      images: [
        "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80",
        "https://images.unsplash.com/photo-1558171813-4c088753af78?w=800&q=80",
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
        "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80"
      ],
      whatsappText: "Hi I would like to order the Silk Thread Tassel Set (₹599)."
    },
    {
      id: "2",
      title: "Pearl & Thread Tassels",
      price: "₹899",
      description: "Delicate pearls paired with fine thread. A touch of tradition for bridal and festive wear.",
      previewText: "Pearls and fine thread for special occasions",
      images: [
        "https://images.unsplash.com/photo-1558171813-4c088753af78?w=800&q=80",
        "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80",
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80"
      ],
      whatsappText: "Hi I would like to order Pearl & Thread Tassels (₹899)."
    },
    {
      id: "3",
      title: "Zari Border Tassels",
      price: "₹749",
      description: "Subtle zari work on cotton thread. Complements printed and embroidered sarees.",
      previewText: "Zari work on cotton thread",
      images: [
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
        "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80",
        "https://images.unsplash.com/photo-1558171813-4c088753af78?w=800&q=80",
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80"
      ],
      whatsappText: "Hi I would like to order Zari Border Tassels (₹749)."
    },
    {
      id: "4",
      title: "Pastel Cotton Tassels",
      price: "₹449",
      description: "Lightweight cotton tassels in blush and sage. Ideal for daily and office wear.",
      previewText: "Blush and sage for everyday wear",
      images: [
        "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80",
        "https://images.unsplash.com/photo-1558171813-4c088753af78?w=800&q=80"
      ],
      whatsappText: "Hi I would like to order Pastel Cotton Tassels (₹449)."
    },
    {
      id: "5",
      title: "Bridal Tassel Set",
      price: "₹1,299",
      description: "Premium set with silk, pearls and minimal zari. Made for your special day.",
      previewText: "Premium silk and pearls for your day",
      images: [
        "https://images.unsplash.com/photo-1558171813-4c088753af78?w=800&q=80",
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
        "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80"
      ],
      whatsappText: "Hi I would like to order Bridal Tassel Set (₹1,299)."
    },
    {
      id: "6",
      title: "Mini Tassel Pack",
      price: "₹349",
      description: "A set of six mini tassels in assorted colours. Mix and match with any saree.",
      previewText: "Six mini tassels, assorted colours",
      images: [
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
        "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80",
        "https://images.unsplash.com/photo-1558171813-4c088753af78?w=800&q=80"
      ],
      whatsappText: "Hi I would like to order Mini Tassel Pack (₹349)."
    },
    {
      id: "7",
      title: "Classic Silk Set",
      price: "₹699",
      description: "Timeless silk tassels in classic colours. Perfect for traditional drapes.",
      previewText: "Classic colours for traditional wear",
      images: [
        "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80",
        "https://images.unsplash.com/photo-1558171813-4c088753af78?w=800&q=80"
      ],
      whatsappText: "Hi I would like to order Classic Silk Set (₹699)."
    },
    {
      id: "8",
      title: "Festive Tassel Pair",
      price: "₹549",
      description: "Elegant pair for festive occasions. Hand-finished with care.",
      previewText: "Elegant pair for festivals",
      images: [
        "https://images.unsplash.com/photo-1558171813-4c088753af78?w=800&q=80",
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
        "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80"
      ],
      whatsappText: "Hi I would like to order Festive Tassel Pair (₹549)."
    },
    {
      id: "9",
      title: "Designer Tassel Set",
      price: "₹999",
      description: "Designer collection with unique colour combinations. Limited pieces.",
      previewText: "Unique colours, limited edition",
      images: [
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
        "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80"
      ],
      whatsappText: "Hi I would like to order Designer Tassel Set (₹999)."
    }
  ];

  var displayedCount = 0;
  var modalGalleryIndex = 0;
  var currentProduct = null;

  function getProductById(id) {
    for (var i = 0; i < products.length; i++) {
      if (products[i].id === id) return products[i];
    }
    return null;
  }

  function waUrl(number, text) {
    var base = "https://wa.me/" + number;
    if (text) base += "?text=" + encodeURIComponent(text);
    return base;
  }

  function renderProductCard(product, isAppend) {
    var img = product.images[0] || "";
    var article = document.createElement("article");
    article.className = "card reveal";
    article.setAttribute("data-product-id", product.id);
    article.innerHTML =
      '<div class="card__img-wrap">' +
        '<img src="' + img + '" alt="" class="card__img" loading="lazy" width="400" height="400">' +
        '<div class="card__preview" aria-hidden="true"><p class="card__preview-text">' + (product.previewText || product.title) + '</p></div>' +
      '</div>' +
      '<div class="card__body">' +
        '<h3 class="card__title">' + product.title + '</h3>' +
        '<p class="card__price">' + product.price + '</p>' +
        '<p class="card__desc">' + product.description + '</p>' +
        '<a href="' + waUrl(WHATSAPP_NUMBER, product.whatsappText) + '" class="btn btn--outline card__order" target="_blank" rel="noopener noreferrer">Order on WhatsApp</a>' +
      '</div>';
    var grid = document.getElementById("products-grid");
    if (!grid) return;
    if (isAppend) {
      article.classList.add("reveal--visible");
      article.style.animation = "fadeIn 0.35s ease-in-out";
      grid.appendChild(article);
    } else {
      grid.appendChild(article);
    }
    article.addEventListener("click", function (e) {
      if (e.target.closest("a")) return;
      openModal(product.id);
    });
  }

  function renderProductsSlice(start, count) {
    var end = Math.min(start + count, products.length);
    for (var i = start; i < end; i++) {
      renderProductCard(products[i], displayedCount > 0);
    }
    displayedCount = end;
    updateViewMoreButton();
    if (displayedCount > INITIAL_DISPLAY && end > start) {
      var nodes = document.querySelectorAll("#products-grid .card");
      if (nodes.length && nodes[nodes.length - 1]) {
        nodes[nodes.length - 1].scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  }

  function updateViewMoreButton() {
    var btn = document.getElementById("view-more-btn");
    if (!btn) return;
    var allLoaded = displayedCount >= products.length;
    btn.textContent = allLoaded ? "Back to Top" : "View More";
    btn.setAttribute("aria-label", allLoaded ? "Scroll to top" : "View more products");
  }

  function openModal(productId) {
    var product = getProductById(productId);
    if (!product) return;
    currentProduct = product;
    modalGalleryIndex = 0;

    var modal = document.getElementById("product-modal");
    var gallery = document.getElementById("modal-gallery");
    var dots = document.getElementById("modal-dots");
    var titleEl = document.getElementById("modal-title");
    var priceEl = document.getElementById("modal-price");
    var descEl = document.getElementById("modal-desc");
    var waEl = document.getElementById("modal-whatsapp");

    if (!modal || !gallery || !titleEl) return;

    titleEl.textContent = product.title;
    priceEl.textContent = product.price;
    descEl.textContent = product.description;
    waEl.href = waUrl(WHATSAPP_NUMBER, product.whatsappText);

    var displayImages = (product.images || []).slice(0, 4);
    var wrap = modal.querySelector(".modal__gallery-wrap");
    if (wrap) wrap.classList.toggle("modal__gallery-wrap--single", displayImages.length <= 1);

    gallery.innerHTML = "";
    displayImages.forEach(function (src) {
      var slide = document.createElement("div");
      slide.className = "modal__gallery-slide";
      slide.innerHTML = '<img src="' + src + '" alt="" loading="lazy">';
      gallery.appendChild(slide);
    });

    dots.innerHTML = "";
    if (displayImages.length > 1) {
      for (var j = 0; j < displayImages.length; j++) {
        var dot = document.createElement("button");
        dot.type = "button";
        dot.className = "modal__dot" + (j === 0 ? " is-active" : "");
        dot.setAttribute("aria-label", "Image " + (j + 1));
        dot.dataset.index = j;
        dot.addEventListener("click", function () {
          setGalleryIndex(parseInt(this.dataset.index, 10));
        });
        dots.appendChild(dot);
      }
    }

    setGalleryIndex(0);
    modal.setAttribute("aria-hidden", "false");
    modal.classList.add("is-open");
    document.body.classList.add("modal-open");
    document.addEventListener("keydown", onModalKeydown);
  }

  function closeModal() {
    var modal = document.getElementById("product-modal");
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    document.removeEventListener("keydown", onModalKeydown);
    currentProduct = null;
  }

  function onModalKeydown(e) {
    if (e.key !== "Escape") return;
    closeModal();
  }

  function setGalleryIndex(index) {
    var galleryEl = document.getElementById("modal-gallery");
    var n = galleryEl ? galleryEl.childElementCount : 0;
    if (!n) return;
    modalGalleryIndex = ((index % n) + n) % n;

    var gallery = document.getElementById("modal-gallery");
    var dots = document.querySelectorAll(".modal__dot");
    if (gallery) gallery.style.transform = "translateX(-" + modalGalleryIndex * 100 + "%)";
    dots.forEach(function (d, i) {
      d.classList.toggle("is-active", i === modalGalleryIndex);
    });
  }

  function galleryNext() {
    if (!currentProduct) return;
    setGalleryIndex(modalGalleryIndex + 1);
  }

  function galleryPrev() {
    if (!currentProduct) return;
    setGalleryIndex(modalGalleryIndex - 1);
  }

  function initModal() {
    var modal = document.getElementById("product-modal");
    var overlay = document.getElementById("modal-overlay");
    var closeBtn = document.getElementById("modal-close");
    var prevBtn = document.getElementById("gallery-prev");
    var nextBtn = document.getElementById("gallery-next");

    if (overlay) overlay.addEventListener("click", closeModal);
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (prevBtn) prevBtn.addEventListener("click", galleryPrev);
    if (nextBtn) nextBtn.addEventListener("click", galleryNext);

    var galleryEl = document.getElementById("modal-gallery");
    if (galleryEl) {
      var touchStartX = 0;
      var touchEndX = 0;
      galleryEl.addEventListener("touchstart", function (e) {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });
      galleryEl.addEventListener("touchend", function (e) {
        touchEndX = e.changedTouches[0].screenX;
        var diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 50) {
          if (diff > 0) galleryNext();
          else galleryPrev();
        }
      }, { passive: true });
    }
  }

  function initViewMore() {
    var btn = document.getElementById("view-more-btn");
    if (!btn) return;
    btn.addEventListener("click", function () {
      if (displayedCount >= products.length) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        renderProductsSlice(displayedCount, VIEW_MORE_COUNT);
      }
    });
  }

  function initReveal() {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal--visible");
          }
        });
      },
      { rootMargin: "0px 0px -32px 0px", threshold: 0.08 }
    );
    document.querySelectorAll(".reveal").forEach(function (el) {
      observer.observe(el);
    });
  }

  function initNav() {
    var btn = document.querySelector(".nav__menu-btn");
    var links = document.querySelector(".nav__links");
    if (!btn || !links) return;

    function setMenuOpen(open) {
      links.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open);
      document.body.classList.toggle("nav-open", open);
    }

    btn.addEventListener("click", function () {
      setMenuOpen(!links.classList.contains("is-open"));
    });

    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && links.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });
  }

  function initFooterYear() {
    var el = document.getElementById("year");
    if (el) el.textContent = new Date().getFullYear();
  }

  function init() {
    renderProductsSlice(0, INITIAL_DISPLAY);
    initModal();
    initViewMore();
    initReveal();
    initNav();
    initFooterYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
