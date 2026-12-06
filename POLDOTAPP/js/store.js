// Store JS - Handles store rendering with product images and cart state
const products = [
      {
    id: 1,
    name: "S19KPro",
    price: "$1800",
    image: "images/s19kpro.jpeg",
    desc: "PROFITABILITY: $4"
  },
       {
    id: 2,
    name: "S21",
    price: "$2500",
    image: "images/S21.jpeg",
    desc: "PROFITABILITY: $6"
  },
      {
    id: 3,
    name: "S21+",
    price: "$3200",
    image: "images/L11-1.jpeg",
    desc: "PROFITABILITY: $7"
  },
      {
    id: 4,
    name: "S21pro",
    price: "$4000",
    image: "images/S21pro.jpeg",
    desc: "PROFITABILITY: $8"
  },
      {
    id: 5,
    name: "A115 pro ",
    price: "$2600",
    image: "images/s21pro-1.jpeg",
    desc: "PROFITABILITY: $7"
  },
      {
    id: 6,
    name: "L7",
    price: "$2100",
    image: "images/L7.jpeg",
    desc: "PROFITABILITY: $5"
  },
      {
    id: 7,
    name: "L9",
    price: "$4500",
    image: "images/L9.jpeg",
    desc: "PROFITABILITY: $9"
  },
 
      {
    id: 8,
    name: "L11",
    price: "$6000",
    image: "images/L11-1.jpeg",
    desc: "PROFITABILITY: $12"
  },
    {
    id: 8,
    name: "M63s",
    price: "$5000",
    image: "images/M63S.jpeg",
    desc: "PROFITABILITY: $13"
  },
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
            <span style="display: none; color: var(--gold); font-weight: bold; font-size: 0.9rem; padding: 1rem; text-align: center;">
              [ Add Image: ${item.image} ]
            </span>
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
