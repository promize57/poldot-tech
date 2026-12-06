// js/gallery.js - Multiple images per category
const galleryItems = [
  // Hosting Facility Category
  { title: "Main Server Hall - Rack Row A", category: "Hosting Facility", image: "images/facility-1.jpg" },
  { title: "Cooling & Ventilation Systems", category: "Hosting Facility", image: "images/facility-2.jpg" },
  { title: "Power Distribution Unit (PDU)", category: "Hosting Facility", image: "images/facility-3.jpg" },

  // Hardware & ASIC Category
  { title: "ASIC S19 Pro Motherboard Testing", category: "Hardware R&D", image: "images/hardware-1.jpg" },
  { title: "Control Board Diagnostics Lab", category: "Hardware R&D", image: "images/hardware-2.jpg" },

  // Cloud & Operations Category
  { title: "Network Operations Center (NOC)", category: "Cloud Operations", image: "/POLDOTAPP/images/tast.jpg" },
  { title: "Multi-Region Server Deployment", category: "Cloud Operations", image: "/POLDOTAPP/images/tast.jpg" }
];

document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("gallery-container");
  if (container) {
    container.innerHTML = galleryItems.map(item => `
      <div class="gallery-card card" style="overflow: hidden; padding: 0;">
        <img src="${item.image}" alt="${item.title}" style="width: 100%; height: 220px; object-fit: cover; display: block;" />
        <div style="padding: 1.25rem;">
          <h4 style="color: var(--text-main); margin-bottom: 0.25rem;">${item.title}</h4>
          <span style="color: var(--gold); font-size: 0.85rem; font-weight: 500;">Category: ${item.category}</span>
        </div>
      </div>
    `).join("");
  }
});