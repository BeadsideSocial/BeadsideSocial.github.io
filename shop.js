// ===== The Beadside Shop: product list =====
// To add a product, copy one block below and change the details.
//
//   category:  "studio"  = made in our studio
//              "artist"  = made by a local artist (add their name in maker)
//              "finds"   = handpicked finds (not handmade)
//   price:     a number like 38, or null to show "Price coming soon"
//   buyLink:   paste the Stripe Payment Link for this item (https://buy.stripe.com/...).
//              Leave it as "" until the item is ready to sell.
//   status:    "available", "coming-soon" or "sold"
//   image:     a photo in the shop folder (save a .jpg and a .webp with the same name, 960x1200 works best)

const SHOP_PRODUCTS = [
  {
    name: "Pearl & Aqua Layered Necklace",
    category: "studio",
    maker: "Beadside Social",
    price: null,
    image: "shop/pearl-aqua-layered-necklace",
    description: "Two strands of pearls and aqua beads with a gold filigree pendant.",
    buyLink: "",
    status: "coming-soon",
  },
  {
    name: "Aqua & Pearl Beaded Bracelet",
    category: "studio",
    maker: "Beadside Social",
    price: null,
    image: "shop/aqua-pearl-bracelet",
    description: "Soft aqua beads with pearls and gold accents.",
    buyLink: "",
    status: "coming-soon",
  },
  {
    name: "Champagne Crystal & Pearl Bracelet",
    category: "studio",
    maker: "Beadside Social",
    price: null,
    image: "shop/champagne-crystal-pearl-bracelet",
    description: "Faceted champagne crystals between creamy pearls.",
    buyLink: "",
    status: "coming-soon",
  },
  {
    name: "Silver Filigree Earrings with Pink Fringe",
    category: "studio",
    maker: "Beadside Social",
    price: null,
    image: "shop/silver-filigree-pink-fringe-earrings",
    description: "Heart-cutout silver filigree with a fringe of pink beads.",
    buyLink: "",
    status: "coming-soon",
  },
  {
    name: "Gold Chandelier Earrings with Crystal Drops",
    category: "studio",
    maker: "Beadside Social",
    price: null,
    image: "shop/gold-chandelier-crystal-drop-earrings",
    description: "Ornate gold chandeliers finished with sparkling crystal drops.",
    buyLink: "",
    status: "coming-soon",
  },
];

// ===== Shop display (no need to edit below) =====
(function shop() {
  const grid = document.getElementById("shop-grid");
  const empty = document.getElementById("shop-empty");
  const tabs = document.querySelectorAll(".shop-tab");
  if (!grid) return;
  const EMAIL = typeof BOOKING_EMAIL !== "undefined" ? BOOKING_EMAIL : "Beadsidesocial@gmail.com";
  const LABELS = { studio: "Made in our studio", artist: "Local artist", finds: "Handpicked find" };
  const EMPTY = {
    all: "New pieces are on their way. Check back soon!",
    studio: "New studio pieces are on their way. Check back soon!",
    artist: "We're welcoming Palm Beach County artists to our shop. Are you a local maker? <a href=\"mailto:" + EMAIL + "?subject=Local%20artist%20in%20the%20Beadside%20Shop\">Tell us about your work</a>.",
    finds: "Our first handpicked finds are being chosen now. Check back soon!",
  };

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function card(p) {
    const price = p.status === "sold" ? "Sold" : p.price != null ? "$" + Number(p.price).toFixed(Number(p.price) % 1 ? 2 : 0) : "Price coming soon";
    let action;
    if (p.status === "available" && p.buyLink) {
      action = `<a class="btn btn-primary shop-buy" href="${esc(p.buyLink)}" target="_blank" rel="noopener">Buy now</a>`;
    } else if (p.status === "sold") {
      action = `<a class="btn btn-quiet shop-buy" href="mailto:${EMAIL}?subject=${encodeURIComponent("Something like: " + p.name)}">Ask for one like it</a>`;
    } else {
      action = `<a class="btn btn-quiet shop-buy" href="mailto:${EMAIL}?subject=${encodeURIComponent("Notify me: " + p.name)}">Notify me</a>`;
    }
    const badge = p.status === "coming-soon" ? '<span class="shop-badge">Coming soon</span>' : p.status === "sold" ? '<span class="shop-badge shop-badge-sold">Sold</span>' : "";
    const maker = p.category === "artist" && p.maker ? ` · by ${esc(p.maker)}` : "";
    return `<li class="shop-card" data-cat="${esc(p.category)}">
      <div class="shop-img">${badge}<picture><source srcset="${esc(p.image)}.webp" type="image/webp"><img src="${esc(p.image)}.jpg" width="960" height="1200" loading="lazy" alt="${esc(p.name)}"></picture></div>
      <p class="shop-cat">${LABELS[p.category] || ""}${maker}</p>
      <h3>${esc(p.name)}</h3>
      ${p.description ? `<p class="shop-desc">${esc(p.description)}</p>` : ""}
      <p class="shop-price">${price}</p>
      ${action}
    </li>`;
  }

  function show(cat) {
    const list = SHOP_PRODUCTS.filter((p) => cat === "all" || p.category === cat);
    grid.innerHTML = list.map(card).join("");
    empty.innerHTML = EMPTY[cat];
    empty.hidden = list.length > 0;
    tabs.forEach((t) => t.setAttribute("aria-selected", t.dataset.cat === cat));
  }

  tabs.forEach((t) => t.addEventListener("click", () => show(t.dataset.cat)));
  show("all");
})();
