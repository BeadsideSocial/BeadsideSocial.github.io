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
//   image:     a photo in the shop folder (save a .jpg and a .webp with the same name, 960x1280 works best)

const SHOP_PRODUCTS = [
  {
    name: "Gold Chandelier Earrings with Sapphire Drops",
    category: "studio",
    maker: "Beadside Social",
    price: null,
    image: "shop/gold-chandelier-crystal-drop-earrings",
    description: "Ornate gold chandeliers with a fringe of pewter beads and a faceted sapphire-blue crystal drop. Lever-back hoops.",
    buyLink: "",
    status: "available",
  },
  {
    name: "Gold Filigree Flower & Pearl Earrings",
    category: "studio",
    maker: "Beadside Social",
    price: null,
    image: "shop/gold-filigree-flower-pearl-earrings",
    description: "Antique-gold filigree flowers set with a pearl and finished with a dangling gold leaf. Lever-back hoops.",
    buyLink: "",
    status: "available",
  },
  {
    name: "Pearl & Crystal Leaf Earrings",
    category: "studio",
    maker: "Beadside Social",
    price: null,
    image: "shop/pearl-crystal-leaf-earrings",
    description: "A glowing pearl and blush crystal above a sparkling crystal leaf. Lovely for brides and special nights. Lever-back hoops.",
    buyLink: "",
    status: "available",
  },
  {
    name: "Pearl Halo & Gold Leaf Earrings",
    category: "studio",
    maker: "Beadside Social",
    price: null,
    image: "shop/pearl-halo-gold-leaf-earrings",
    description: "A satin pearl framed in a twisted gold ring, with a gold leaf drop. Lever-back hoops.",
    buyLink: "",
    status: "available",
  },
  {
    name: "Pearl & Gold Star Earrings",
    category: "studio",
    maker: "Beadside Social",
    price: null,
    image: "shop/pearl-gold-star-leaf-earrings",
    description: "Stacked pearls and little gold stars ending in a gold leaf. Lever-back hoops.",
    buyLink: "",
    status: "available",
  },
  {
    name: "Champagne Pearl & Pinecone Earrings",
    category: "studio",
    maker: "Beadside Social",
    price: null,
    image: "shop/champagne-pearl-pinecone-earrings",
    description: "Champagne and ivory pearls with a tiny gold pinecone. A festive gift for the holidays. Lever-back hoops.",
    buyLink: "",
    status: "available",
  },
  {
    name: "Crystal Flower & Pearl Earrings",
    category: "studio",
    maker: "Beadside Social",
    price: null,
    image: "shop/crystal-flower-pearl-earrings",
    description: "Clear faceted crystals hand-wrapped in gold wire into a flower around a pearl. Long gold ear wires.",
    buyLink: "",
    status: "available",
  },
  {
    name: "Teal Flower & Pearl Earrings",
    category: "studio",
    maker: "Beadside Social",
    price: null,
    image: "shop/teal-flower-pearl-earrings",
    description: "Teal glass beads wire-wrapped into a daisy with a pearl center. Gold fish-hook ear wires.",
    buyLink: "",
    status: "available",
  },
  {
    name: "Silver Heart Earrings with Pink Fringe",
    category: "studio",
    maker: "Beadside Social",
    price: null,
    image: "shop/silver-filigree-pink-fringe-earrings",
    description: "Silver filigree with a heart cutout and a playful fringe of pink beads. Silver fish-hook ear wires.",
    buyLink: "",
    status: "available",
  },
  {
    name: "Blue & Pearl Cluster Earrings",
    category: "studio",
    maker: "Beadside Social",
    price: null,
    image: "shop/blue-pearl-cluster-earrings",
    description: "Three little strands of soft blue beads, pearls and gold. Gold fish-hook ear wires.",
    buyLink: "",
    status: "available",
  },
  {
    name: "Champagne Crystal & Pearl Bracelet",
    category: "studio",
    maker: "Beadside Social",
    price: null,
    image: "shop/champagne-crystal-pearl-bracelet",
    description: "Faceted champagne crystals between creamy pearls and gold accents. Adjustable with an extender chain.",
    buyLink: "",
    status: "available",
  },
  {
    name: "Aqua & Turquoise Pearl Bracelet",
    category: "studio",
    maker: "Beadside Social",
    price: null,
    image: "shop/aqua-pearl-bracelet",
    description: "Soft aqua beads with a turquoise centerpiece, pearls and gold accents. Adjustable with an extender chain.",
    buyLink: "",
    status: "available",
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
    } else if (p.status === "available") {
      action = `<a class="btn btn-primary shop-buy" href="mailto:${EMAIL}?subject=${encodeURIComponent("I'd like to buy: " + p.name)}">Request this piece</a>`;
    } else if (p.status === "sold") {
      action = `<a class="btn btn-quiet shop-buy" href="mailto:${EMAIL}?subject=${encodeURIComponent("Something like: " + p.name)}">Ask for one like it</a>`;
    } else {
      action = `<a class="btn btn-quiet shop-buy" href="mailto:${EMAIL}?subject=${encodeURIComponent("Notify me: " + p.name)}">Notify me</a>`;
    }
    const badge = p.status === "coming-soon" ? '<span class="shop-badge">Coming soon</span>' : p.status === "sold" ? '<span class="shop-badge shop-badge-sold">Sold</span>' : "";
    const maker = p.category === "artist" && p.maker ? ` · by ${esc(p.maker)}` : "";
    return `<li class="shop-card" data-cat="${esc(p.category)}">
      <div class="shop-img">${badge}<picture><source srcset="${esc(p.image)}.webp" type="image/webp"><img src="${esc(p.image)}.jpg" width="960" height="1280" loading="lazy" alt="${esc(p.name)}"></picture></div>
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
