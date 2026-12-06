// js/gallery.js - Album Folder System + Fullscreen Photo Lightbox

// Step 1: Define your Albums. Each album contains its own list of photos!
const galleryAlbums = [
  {
    id: "hosting-facility",
    title: "Hosting Facility & Racks",
    description: "Inside our 450+ PH/s high-density server halls and thermal cooling infrastructure.",
    coverImage: "images/facility-cover.jpg",
    photos: [
      { title: "Main Server Hall - Rack Row A", src: "images/facility-1.jpg" },
      { title: "Industrial Air & Immersion Cooling", src: "images/facility-2.jpg" },
      { title: "High-Voltage Power Distribution Units", src: "images/facility-3.jpg" },
      { title: "24/7 Security & Monitoring Room", src: "images/facility-4.jpg" }
    ]
  },
  {
    id: "hardware-rd",
    title: "Hardware & ASIC R&D Lab",
    description: "Chip-level diagnostics, custom control boards, and S19 series testing benches.",
    coverImage: "images/hardware-cover.jpg",
    photos: [
      { title: "ASIC S19 Pro Hashboard Diagnostics", src: "images/hardware-1.jpg" },
      { title: "Poldot Custom Control Board Assembly", src: "images/hardware-2.jpg" },
      { title: "Thermal Stress Testing Chamber", src: "images/hardware-3.jpg" }
    ]
  },
  {
    id: "cloud-operations",
    title: "Cloud & Network Operations",
    description: "Global enterprise server clusters and real-time telemetry dashboards.",
    coverImage: "images/cloud-cover.jpg",
    photos: [
      { title: "Network Operations Center (NOC)", src: "images/cloud-1.jpg" },
      { title: "Fiber Optic Backbone Switchgear", src: "images/cloud-2.jpg" },
      { title: "Enterprise Client Telemetry Wall", src: "images/cloud-3.jpg" }
    ]
  },
  {
    id: "corporate-events",
    title: "Corporate Summits & Team",
    description: "Highlights from annual tech conferences, engineering workshops, and client visits.",
    coverImage: "images/events-cover.jpg",
    photos: [
      { title: "Poldot Annual Tech Summit 2026", src: "images/events-1.jpg" },
      { title: "Infrastructure Engineering Team", src: "images/events-2.jpg" }
    ]
  }
];

let currentAlbum = null;
let currentPhotoIndex = 0;

// View 1: Render All Album Folders
function showAlbums() {
  currentAlbum = null;
  const container = document.getElementById("gallery-container");
  const heading = document.getElementById("gallery-heading");
  const subheading = document.getElementById("gallery-subheading");
  const backBtn = document.getElementById("back-to-albums-btn");

  heading.innerHTML = 'Media & <span>Project Albums</span>';
  subheading.textContent = "Select an album folder below to explore photos from each facility and division.";
  backBtn.style.display = "none";

  container.innerHTML = galleryAlbums.map(album => `
    <div class="album-card" onclick="openAlbum('${album.id}')">
      <div style="position: relative;">
        <img src="${album.coverImage}" alt="${album.title}" class="album-cover"
             onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
        <!-- Fallback placeholder if image file isn't added yet -->
        <div style="display: none; width: 100%; height: 220px; background: linear-gradient(135deg, #0A192F, #1E293B); align-items: center; justify-content: center; color: var(--gold); font-weight: bold;">
          [ ${album.title} Cover ]
        </div>
        <span style="position: absolute; bottom: 12px; right: 12px; background: rgba(7, 15, 30, 0.85); color: var(--gold); border: 1px solid var(--gold); padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.8rem; font-weight: 600;">
          ${album.photos.length} Photos
        </span>
      </div>
      <div style="padding: 1.5rem;">
        <h3 style="color: var(--text-main); margin-bottom: 0.5rem;">${album.title}</h3>
        <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1rem;">${album.description}</p>
        <span style="color: var(--gold); font-weight: 600; font-size: 0.9rem;">Open Album &rarr;</span>
      </div>
    </div>
  `).join("");
}

// View 2: Open a Specific Album and Show Its Photos
function openAlbum(albumId) {
  const album = galleryAlbums.find(a => a.id === albumId);
  if (!album) return;

  currentAlbum = album;
  const container = document.getElementById("gallery-container");
  const heading = document.getElementById("gallery-heading");
  const subheading = document.getElementById("gallery-subheading");
  const backBtn = document.getElementById("back-to-albums-btn");

  heading.innerHTML = `Album: <span>${album.title}</span>`;
  subheading.textContent = `${album.description} (Click any photo to view full screen)`;
  backBtn.style.display = "inline-block";

  container.innerHTML = album.photos.map((photo, index) => `
    <div class="photo-card" onclick="openLightbox(${index})">
      <img src="${photo.src}" alt="${photo.title}" class="photo-thumb"
           onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
      <!-- Fallback placeholder if image file isn't added yet -->
      <div style="display: none; width: 100%; height: 220px; background: #112240; align-items: center; justify-content: center; color: var(--gold); font-weight: bold;">
        [ ${photo.title} ]
      </div>
      <div style="padding: 1rem 1.25rem;">
        <h4 style="color: var(--text-main); font-size: 1rem;">${photo.title}</h4>
        <span style="color: var(--text-muted); font-size: 0.8rem;">Click to enlarge</span>
      </div>
    </div>
  `).join("");
}

// View 3: Fullscreen Lightbox Modal Functions
function openLightbox(index) {
  if (!currentAlbum) return;
  currentPhotoIndex = index;
  updateLightboxContent();
  document.getElementById("lightbox").classList.add("active");
}

function updateLightboxContent() {
  const photo = currentAlbum.photos[currentPhotoIndex];
  const img = document.getElementById("lightbox-img");
  const caption = document.getElementById("lightbox-caption");

  img.src = photo.src;
  caption.textContent = `${photo.title} (${currentPhotoIndex + 1} of ${currentAlbum.photos.length})`;
}

function changePhoto(direction) {
  if (!currentAlbum) return;
  const total = currentAlbum.photos.length;
  currentPhotoIndex = (currentPhotoIndex + direction + total) % total;
  updateLightboxContent();
}

function closeLightbox(event, force = false) {
  if (force || event.target.id === "lightbox") {
    document.getElementById("lightbox").classList.remove("active");
  }
}

// Initialize Gallery with Albums View on Page Load
document.addEventListener("DOMContentLoaded", () => {
  showAlbums();
});
