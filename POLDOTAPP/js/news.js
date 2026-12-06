// News JS - Handles news feed rendering
const newsArticles = [
  { title: "Poldot Tech Unveils Next-Gen Mining ASIC Controllers", date: "October 14, 2026", category: "Hardware", desc: "Our new controller series boosts power efficiency by 24% while integrating real-time telemetry." },
  { title: "Poldot Enterprise Cloud Platform Reaches 99.999% Uptime", date: "August 22, 2026", category: "Cloud", desc: "A major milestone reached across all distributed multi-region server hubs." },
  { title: "Partnership Announcement with Global Supply Chain Leaders", date: "May 03, 2026", category: "Corporate", desc: "Expanding hardware tracking logistics and direct factory procurement pipelines." },

];

document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("news-container");
  if (container) {
    container.innerHTML = newsArticles.map(item => `
      <div class="card">
        <span style="background: rgba(212,175,55,0.2); color: var(--gold); padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.8rem;">${item.category}</span>
        <h3 style="margin: 0.75rem 0 0.5rem 0;">${item.title}</h3>
        <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 1rem;">${item.date}</p>
        <p style="color: var(--text-muted);">${item.desc}</p>
      </div>
    `).join("");
  }
});
