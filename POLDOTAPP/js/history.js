// History JS - Render timeline events
const historyEvents = [
  { year: "2026", title: "Global Cloud Expansion", desc: "Expanded cloud data center presence across Europe and Africa." },
  { year: "2024", title: "Enterprise Hardware Division", desc: "Formally launched specialized ASIC chip testing and hardware engineering division." },
  { year: "2021", title: "Initial Cloud Software Suite", desc: "Pioneered proprietary backend microservice frameworks for enterprise logistics." },
  { year: "2018", title: "Company Founding", desc: "Poldot Technology established to address hardware-software interface challenges." }
];

document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("history-timeline");
  if (container) {
    container.innerHTML = historyEvents.map(evt => `
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <h3 style="color: var(--gold);">${evt.year} - ${evt.title}</h3>
        <p style="color: var(--text-muted); margin-top: 0.5rem;">${evt.desc}</p>
      </div>
    `).join("");
  }
});
