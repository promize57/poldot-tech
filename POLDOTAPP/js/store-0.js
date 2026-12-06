// Store JS - Handles responsive store rendering with product images and cart state
const products = [
  {
    id: 1,
    name: "Poldot ASIC Controller Board S19 Pro",
    price: "$450.00",
    image: "images/tast.jpg",
    desc: "High-precision hardware mining control board with updated diagnostics."
  },
  {
    id: 2,
    name: "Enterprise Cloud Gateway License",
    price: "$299/mo",
    image: "images/store-gateway.jpg",
    desc: "Scalable backend management interface for multi-region server clusters."
  },
  {
    id: 3,
    name: "Secure Vault IoT Module",
    price: "$180.00",
    image: "images/store-iot.jpg",
    desc: "Encrypted hardware cryptographic chip for IoT sensor communication."
  },
  {
    id: 4,
    name: "Custom Firmware Suite v4.2",
    price: "$120.00",
    image: "images/store-firmware.jpg",
    desc: "Optimized firmware tuning toolkit for efficiency and low-power states."
  }
];

let cartCount = 0;

function addToCart(name) {
  cartCount++;
  const countEl = document.getElementById("cart-count");
  if (countEl) {
    countEl.innerText = cartCount;
  }
  alert(name + " added to your cart!");
}

document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("products-container");
  if (container) {
    container.innerHTML = products.map(item => `
      <div class="card" style="display: flex; flex-direction: column; justify-content: space-between;">
        <div>
          <div class="product-img-box">
            <img src="${item.image}" alt="${item.name}"
                 onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <div class="media-fallback">
              [ Add Image: ${item.image} ]
            </div>
          </div>
          <h3 style="color: var(--text-main); margin-bottom: 0.5rem;">${item.name}</h3>
          <p style="color: var(--gold); font-size: 1.25rem; font-weight: bold; margin-bottom: 0.75rem;">${item.price}</p>
          <p style="color: var(--text-muted); margin-bottom: 1.5rem;">${item.desc}</p>
        </div>
        <button onclick="addToCart('${item.name}')" class="btn" style="width: 100%;">Add to Cart</button>
      </div>
    `).join("");
  }
});
