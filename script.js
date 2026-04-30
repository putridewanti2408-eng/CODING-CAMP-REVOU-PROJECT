/* ============================================================
   CODINGCAMPSTORE — Product Data & Search Logic
   ============================================================ */

// ── Product Data ──────────────────────────────────────────────
const products = [

  // ── FURNITURE (30 items) ──────────────────────────────────
  {
    id: 1,
    name: "Minimalist Oak Dining Table",
    category: "furniture",
    price: 19500,
    emoji: "🪑"
  },
  {
    id: 2,
    name: "Velvet Accent Chair",
    category: "furniture",
    price: 17800,
    emoji: "🛋️"
  },
  {
    id: 3,
    name: "Scandinavian Bookshelf",
    category: "furniture",
    price: 15200,
    emoji: "📚"
  },
  {
    id: 4,
    name: "Marble Coffee Table",
    category: "furniture",
    price: 18900,
    emoji: "☕"
  },
  {
    id: 5,
    name: "Linen 3-Seater Sofa",
    category: "furniture",
    price: 19900,
    emoji: "🛋️"
  },
  {
    id: 6,
    name: "Walnut Bedside Table",
    category: "furniture",
    price: 13400,
    emoji: "🌙"
  },
  {
    id: 7,
    name: "Industrial Floor Lamp",
    category: "furniture",
    price: 12500,
    emoji: "💡"
  },
  {
    id: 8,
    name: "Rattan Lounge Chair",
    category: "furniture",
    price: 16700,
    emoji: "🌿"
  },
  {
    id: 9,
    name: "Floating Wall Shelf Set",
    category: "furniture",
    price: 11500,
    emoji: "🪵"
  },
  {
    id: 10,
    name: "King Platform Bed Frame",
    category: "furniture",
    price: 19800,
    emoji: "🛏️"
  },
  {
    id: 11,
    name: "Glass Display Cabinet",
    category: "furniture",
    price: 18200,
    emoji: "🪟"
  },
  {
    id: 12,
    name: "Teak Garden Bench",
    category: "furniture",
    price: 14600,
    emoji: "🌳"
  },
  {
    id: 13,
    name: "Ergonomic Office Chair",
    category: "furniture",
    price: 17300,
    emoji: "💼"
  },
  {
    id: 14,
    name: "Bamboo Storage Chest",
    category: "furniture",
    price: 13100,
    emoji: "📦"
  },
  {
    id: 15,
    name: "Pendant Ceiling Light",
    category: "furniture",
    price: 12000,
    emoji: "🔆"
  },
  {
    id: 16,
    name: "Solid Wood Wardrobe",
    category: "furniture",
    price: 19200,
    emoji: "👔"
  },
  {
    id: 17,
    name: "Ceramic Side Table",
    category: "furniture",
    price: 11800,
    emoji: "🏺"
  },
  {
    id: 18,
    name: "Upholstered Dining Chair",
    category: "furniture",
    price: 14900,
    emoji: "🍽️"
  },
  {
    id: 19,
    name: "Minimalist TV Console",
    category: "furniture",
    price: 16400,
    emoji: "📺"
  },
  {
    id: 20,
    name: "Woven Jute Rug 2x3m",
    category: "furniture",
    price: 15700,
    emoji: "🟫"
  },
  {
    id: 21,
    name: "Brass Reading Lamp",
    category: "furniture",
    price: 13800,
    emoji: "🕯️"
  },
  {
    id: 22,
    name: "Modular Corner Sofa",
    category: "furniture",
    price: 19700,
    emoji: "🛋️"
  },
  {
    id: 23,
    name: "Wooden Ladder Shelf",
    category: "furniture",
    price: 12300,
    emoji: "🪜"
  },
  {
    id: 24,
    name: "Velvet Ottoman Pouf",
    category: "furniture",
    price: 11200,
    emoji: "🟣"
  },
  {
    id: 25,
    name: "Concrete Planter Stand",
    category: "furniture",
    price: 11000,
    emoji: "🌱"
  },
  {
    id: 26,
    name: "Antique Mirror Frame",
    category: "furniture",
    price: 16900,
    emoji: "🪞"
  },
  {
    id: 27,
    name: "Folding Study Desk",
    category: "furniture",
    price: 14200,
    emoji: "📝"
  },
  {
    id: 28,
    name: "Rattan Hanging Chair",
    category: "furniture",
    price: 18500,
    emoji: "🌀"
  },
  {
    id: 29,
    name: "Linen Window Curtain Set",
    category: "furniture",
    price: 13600,
    emoji: "🪟"
  },
  {
    id: 30,
    name: "Geometric Bookend Set",
    category: "furniture",
    price: 11400,
    emoji: "📐"
  },

  // ── CLOTHES (20 items) ────────────────────────────────────
  {
    id: 31,
    name: "Classic White Oxford Shirt",
    category: "clothes",
    price: 16500,
    emoji: "👕"
  },
  {
    id: 32,
    name: "Slim-Fit Black Trousers",
    category: "clothes",
    price: 17200,
    emoji: "👖"
  },
  {
    id: 33,
    name: "Cashmere Turtleneck Sweater",
    category: "clothes",
    price: 19400,
    emoji: "🧥"
  },
  {
    id: 34,
    name: "Linen Summer Dress",
    category: "clothes",
    price: 15800,
    emoji: "👗"
  },
  {
    id: 35,
    name: "Tailored Blazer — Charcoal",
    category: "clothes",
    price: 19900,
    emoji: "🧣"
  },
  {
    id: 36,
    name: "Monochrome Striped Tee",
    category: "clothes",
    price: 12800,
    emoji: "👕"
  },
  {
    id: 37,
    name: "Wide-Leg Palazzo Pants",
    category: "clothes",
    price: 16100,
    emoji: "👖"
  },
  {
    id: 38,
    name: "Wool Overcoat — Ivory",
    category: "clothes",
    price: 19600,
    emoji: "🧥"
  },
  {
    id: 39,
    name: "Silk Wrap Blouse",
    category: "clothes",
    price: 18300,
    emoji: "👚"
  },
  {
    id: 40,
    name: "Denim Straight-Cut Jeans",
    category: "clothes",
    price: 14700,
    emoji: "👖"
  },
  {
    id: 41,
    name: "Knit Cardigan — Cream",
    category: "clothes",
    price: 17600,
    emoji: "🧶"
  },
  {
    id: 42,
    name: "Pleated Midi Skirt",
    category: "clothes",
    price: 15300,
    emoji: "👗"
  },
  {
    id: 43,
    name: "Merino Wool Scarf",
    category: "clothes",
    price: 13200,
    emoji: "🧣"
  },
  {
    id: 44,
    name: "Structured Tote Bag",
    category: "clothes",
    price: 18700,
    emoji: "👜"
  },
  {
    id: 45,
    name: "Leather Belt — Black",
    category: "clothes",
    price: 11600,
    emoji: "👔"
  },
  {
    id: 46,
    name: "Relaxed Linen Shirt",
    category: "clothes",
    price: 14400,
    emoji: "👕"
  },
  {
    id: 47,
    name: "Cropped Puffer Jacket",
    category: "clothes",
    price: 19100,
    emoji: "🧥"
  },
  {
    id: 48,
    name: "Ribbed Knit Beanie",
    category: "clothes",
    price: 11100,
    emoji: "🧢"
  },
  {
    id: 49,
    name: "Satin Evening Blouse",
    category: "clothes",
    price: 17900,
    emoji: "✨"
  },
  {
    id: 50,
    name: "Classic Trench Coat",
    category: "clothes",
    price: 19300,
    emoji: "🧥"
  }
];

// ── State ──────────────────────────────────────────────────────
let currentFilter = "all";
let currentSearch = "";
let currentSort   = "default";

// ── Helpers ───────────────────────────────────────────────────
function formatRupiah(amount) {
  return "Rp " + amount.toLocaleString("id-ID");
}

function getFilteredProducts() {
  let list = [...products];

  // Category filter
  if (currentFilter !== "all") {
    list = list.filter(p => p.category === currentFilter);
  }

  // Search filter
  if (currentSearch.trim() !== "") {
    const q = currentSearch.toLowerCase();
    list = list.filter(p => p.name.toLowerCase().includes(q));
  }

  // Sort
  if (currentSort === "price-asc") {
    list.sort((a, b) => a.price - b.price);
  } else if (currentSort === "price-desc") {
    list.sort((a, b) => b.price - a.price);
  } else if (currentSort === "name-asc") {
    list.sort((a, b) => a.name.localeCompare(b.name));
  }

  return list;
}

// ── Render ────────────────────────────────────────────────────
function renderProducts() {
  const grid      = document.getElementById("productGrid");
  const noResults = document.getElementById("noResults");
  const countEl   = document.getElementById("resultsCount");

  const list = getFilteredProducts();

  countEl.textContent = `Showing ${list.length} product${list.length !== 1 ? "s" : ""}`;

  if (list.length === 0) {
    grid.innerHTML = "";
    noResults.classList.remove("hidden");
    return;
  }

  noResults.classList.add("hidden");

  grid.innerHTML = list.map(p => `
    <div class="product-card" data-id="${p.id}">
      <span class="card-badge badge-${p.category}">
        ${p.category === "furniture" ? "Furniture" : "Clothes"}
      </span>
      <div class="card-img-wrap">
        <div class="card-img-placeholder">${p.emoji}</div>
      </div>
      <div class="card-body">
        <p class="card-category">${p.category}</p>
        <h3 class="card-name">${p.name}</h3>
        <div class="card-footer">
          <span class="card-price">${formatRupiah(p.price)}</span>
          <button class="card-btn" onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join("");
}

// ── Cart (simple toast feedback) ─────────────────────────────
function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  showToast(`"${product.name}" added to cart!`);
}

function showToast(message) {
  // Remove existing toast
  const existing = document.getElementById("toast");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.id = "toast";
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 32px;
    right: 32px;
    background: #0a0a0a;
    color: #ffffff;
    padding: 14px 24px;
    font-size: 0.85rem;
    letter-spacing: 0.06em;
    z-index: 9999;
    box-shadow: 0 8px 32px rgba(0,0,0,0.25);
    animation: slideIn 0.3s ease;
    max-width: 320px;
    line-height: 1.5;
  `;

  // Inject keyframe if not present
  if (!document.getElementById("toastStyle")) {
    const style = document.createElement("style");
    style.id = "toastStyle";
    style.textContent = `
      @keyframes slideIn {
        from { opacity: 0; transform: translateY(16px); }
        to   { opacity: 1; transform: translateY(0); }
      }
    `;
    document.head.appendChild(style);
  }

  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transition = "opacity 0.4s ease";
    setTimeout(() => toast.remove(), 400);
  }, 2800);
}

// ── Event Listeners ───────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {

  // Initial render
  renderProducts();

  // Search input
  const searchInput = document.getElementById("searchInput");
  searchInput.addEventListener("input", (e) => {
    currentSearch = e.target.value;
    renderProducts();
  });

  // Filter buttons
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      renderProducts();
    });
  });

  // Sort select
  const sortSelect = document.getElementById("sortSelect");
  sortSelect.addEventListener("change", (e) => {
    currentSort = e.target.value;
    renderProducts();
  });

  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // Intersection Observer for subtle fade-in on cards
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, { threshold: 0.1 });

  // Re-observe after render
  const observeCards = () => {
    document.querySelectorAll(".product-card").forEach((card, i) => {
      card.style.opacity = "0";
      card.style.transform = "translateY(20px)";
      card.style.transition = `opacity 0.4s ease ${i * 0.04}s, transform 0.4s ease ${i * 0.04}s`;
      observer.observe(card);
    });
  };

  // Small delay to let DOM settle
  setTimeout(observeCards, 50);
});
