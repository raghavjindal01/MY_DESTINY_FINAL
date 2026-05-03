const app = document.querySelector("#app");

const A = "";
const heroImage = "photos/photo-02.jpg";
const printImage = "photos/photo-03.jpg";
const products = [
  "photos/photo-04.jpg",
  "photos/photo-05.jpg",
  "photos/photo-06.jpg",
  "photos/photo-07.jpg",
  "photos/photo-08.jpg",
  "photos/photo-09.jpg",
  "photos/photo-10.jpg",
];
const dashItems = [
  ["overview", "Overview"],
  ["quote-requests", "Quote Requests"],
  ["orders", "Orders"],
  ["print-jobs", "Print Jobs"],
  ["files", "Files"],
  ["customers", "Customers"],
  ["inventory", "Inventory"],
  ["printers", "Printers"],
  ["analytics", "Analytics"],
  ["notifications", "Notifications"],
  ["settings", "Settings"],
];

const rows = {
  quotes: [
    ["#QR-1045", "John Doe", "PLA", "3 Parts", "Deadline: Mar 20", "Pending"],
    ["#QR-1046", "RoboTech", "PETG", "5 Parts", "Deadline: Mar 21", "Review"],
    ["#QR-1047", "ArchDesign", "Resin", "1 Model", "Deadline: Mar 22", "Quoted"],
  ],
  orders: [
    ["ORD-118", "John Doe", "In Production", "PLA", "$248", "Mar 25"],
    ["ORD-117", "RoboTech", "Completed", "PETG", "$860", "Mar 21"],
    ["ORD-116", "ArchDesign", "Shipped", "Resin", "$1,120", "Mar 22"],
  ],
  jobs: [
    ["PJ-204", "ORD-118", "Printer-2", "PLA", "Printing", "3h 45m"],
    ["PJ-203", "ORD-117", "Printer-4", "PETG", "Queued", "5h 20m"],
    ["PJ-202", "ORD-116", "Printer-1", "Resin", "Completed", "6h 15m"],
  ],
  inventory: [
    ["PLA", "PLA stock level critical", "Remaining Stock: 0.5kg"],
    ["ABS", "ABS stock level low", "Current inventory at 28% capacity. Plan reorder within the next week."],
    ["PETG", "PETG stock level low", "Current inventory at 35% capacity. Adequate for current jobs but monitor closely."],
    ["Resin", "Resin stock level adequate", "Current inventory at 62% capacity. No immediate action needed at this time."],
    ["TPU", "TPU stock level adequate", "Current inventory at 58% capacity. Sufficient for scheduled production runs."],
  ],
  customers: [
    ["John Doe", "8 orders", "$12,400", "Active"],
    ["RoboTech", "4 orders", "$3,210", "Review"],
    ["ArchDesign", "12 orders", "$18,900", "Active"],
  ],
  files: [
    ["gearbox-v2.stl", "STL", "John Doe", "Today"],
    ["housing-final.3mf", "3MF", "RoboTech", "Yesterday"],
    ["client-brief.pdf", "PDF", "ArchDesign", "Mar 22"],
  ],
  printers: [
    ["Printer 01", "Prusa i3", "Available", "Ready for next job"],
    ["Printer 02", "Creality CR-10", "Printing", "PLA job in progress"],
    ["Printer 03", "Ultimaker S5", "Maintenance", "Nozzle check needed"],
    ["Printer 04", "Formlabs Form 3", "Queued", "Resin job pending"],
  ],
};

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "instant" });
}

function route() {
  const raw = location.hash.replace(/^#\/?/, "") || "home";
  const parts = raw.split("/").filter(Boolean);
  if (parts[0] === "dashboard") return renderDashboard(parts[1] || "overview", parts[2]);
  if (parts[0] === "3d-printing") return renderPrinting();
  if (parts[0] === "content-creation") return renderContent();
  if (parts[0] === "content-upload") return renderUpload();
  return renderHome();
}

function siteHeader(active = "") {
  return `
    <header class="site-header dark-head">
      <a class="brand" href="#/home" aria-label="Destny"></a>
      <button class="menu-toggle" aria-label="Menu">☰</button>
      <nav class="main-nav">
        <a href="#/home" data-scroll="services">Services</a>
        <a class="${active === "print" ? "active" : ""}" href="#/3d-printing">3D Printing</a>
        <a href="#/home" data-scroll="developers">Developers</a>
        <a href="#/dashboard">Dashboard</a>
      </nav>
      <div class="header-actions">
        <a class="btn" href="#/content-creation">Log in</a>
        <a class="btn primary" href="#/content-upload">Sign up</a>
      </div>
    </header>`;
}

function dashHeader(section) {
  return `
    <header class="site-header dark-head dashboard-head">
      <a class="brand" href="#/home" aria-label="Destny"></a>
      <button class="menu-toggle" aria-label="Menu">☰</button>
      <nav class="main-nav">
        <a href="#/home">Home</a>
        <a href="#/3d-printing">3D Printing</a>
        <a href="#/content-creation">Creations</a>
        <a class="active" href="#/dashboard">Dashboard</a>
      </nav>
      <div class="header-actions">
        <a class="btn" href="#/content-creation">Creations</a>
      </div>
    </header>`;
}

function footer(cls = "") {
  return `
    <footer class="footer ${cls}">
      <div id="contact" class="subscribe">
        <div>
          <h3>Stay updated on 3D Printing</h3>
          <p>Get updates about new materials, printing tips, and service offers.</p>
        </div>
        <form class="subscribe-form">
          <input placeholder="Your email here">
          <button class="btn">Subscribe</button>
        </form>
      </div>
      <div class="footer-grid">
        <div class="footer-logo">Destny</div>
        <div>
          <h4>Company</h4>
          <a>About Us</a><a>Our Services</a><a>Portfolio</a><a>Careers</a><a>Contact</a>
        </div>
        <div>
          <h4>3D Printing</h4>
          <a>Materials</a><a>Pricing</a><a>Upload Design</a><a>Print Capabilities</a><a>Support</a>
        </div>
        <div>
          <h4>Legal</h4>
          <a>Privacy Policy</a><a>Terms of Service</a><a>Cookie Settings</a><a>Compliance</a>
        </div>
        <div>
          <h4>Social</h4>
          <a>X</a><a>LinkedIn</a><a>Facebook</a><a>Instagram</a><a>YouTube</a>
        </div>
        <div>
          <h4>Connect</h4>
          <a>Get in touch</a><a>Schedule a call</a><a>Request a quote</a><a>View portfolio</a>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2025 Spacelance. All rights reserved.</span>
        <span>Privacy Policy &nbsp;&nbsp; Terms of Service &nbsp;&nbsp; Cookies Settings</span>
      </div>
    </footer>`;
}

function img(n) {
  return `style="background-image:linear-gradient(to top,rgba(5,5,5,.55),rgba(5,5,5,.12)),url('${A}${products[(n - 1) % products.length]}')"`;
}

function renderHome() {
  scrollToTop();
  app.className = "theme-dark";
  app.innerHTML = `
    ${siteHeader()}
    <main>
      <section class="home-hero center">
        <h1 class="hero-title">Build and launch your<br><span class="accent">startup faster</span></h1>
        <p class="lead">Destny connects startups with developers, AI engineers, and 3D printing services to turn ideas into real products.</p>
        <div class="cta-row center-row">
          <a class="btn primary" href="#/content-upload">Get Started</a>
          <a class="btn" href="#/home" data-scroll="contact">Contact Team</a>
        </div>
      </section>
      <section id="services" class="section center">
        <h2 class="section-title">Everything you need to <span class="accent">build</span></h2>
        <p class="lead">Choose the services you need to build, launch, and scale your startup.</p>
        <div class="grid service-grid text-left">
          <div class="service-mini">
            ${["Web development", "AI development", "MVP development", "3D printing"].map((t, i) => serviceCard(t, i + 1)).join("")}
          </div>
          <article class="card feature-panel">
            <div class="media" ${img(5)}></div>
            <div class="body">
              <p class="eyebrow">Growth</p>
              <h3>Product Launch & Growth</h3>
              <p>Get your product in front of the right audience with launch strategies and growth support.</p>
              <a class="btn" href="#/content-upload">Explore</a>
            </div>
          </article>
        </div>
      </section>
      <section class="section split">
        <div>
          <p class="eyebrow">Build</p>
          <h2 class="section-title">Get your MVP to market in <span class="accent">weeks</span></h2>
          <p class="lead">We help startups build and launch MVPs quickly so you can validate ideas, gather feedback, and scale faster.</p>
          <div class="two-features">
            <div>
              <h3>Speed</h3>
              <p>Launch in weeks, not months with our rapid development process.</p>
            </div>
            <div>
              <h3>Expertise</h3>
              <p>Work with experienced engineers who specialize in scalable startup products.</p>
            </div>
          </div>
          <a class="btn primary" href="#/content-upload">Start Your Project</a>
        </div>
        <div class="media glow" style="min-height:520px;background-image:url('${A}')"></div>
      </section>
      <section id="developers" class="section center">
        <h2 class="section-title">Hire the right <span class="accent">engineer</span></h2>
        <p class="lead">Hire experienced developers and engineers ready to build and scale your product.</p>
        <div class="grid talent-grid text-left">
          ${["Frontend Engineers", "AI Engineers", "UI/UX Designers", "DevOps Engineers", "Browse All Developers"].map((t, i) => talentCard(t, i + 1)).join("")}
        </div>
      </section>
    </main>
    ${footer()}`;
  bindCommon();
}

function serviceCard(title, n) {
  return `
    <article class="card service-card">
      <div class="media" ${img(n)}></div>
      <div class="body">
        <p class="eyebrow">${title.split(" ")[0]}</p>
        <h3>${title}</h3>
        <p>Custom, fast, and production-ready support for modern startups.</p>
        <a href="#/3d-printing">Learn →</a>
      </div>
    </article>`;
}

function talentCard(title, n) {
  return `
    <article class="card talent-card">
      <div class="body">
        <h3>${title}</h3>
        <p>Specialists ready to build polished, scalable product experiences.</p>
        <a href="#/content-upload">Hire →</a>
      </div>
      <div class="media" ${img(n)}></div>
    </article>`;
}

function renderPrinting() {
  scrollToTop();
  app.className = "theme-dark";
  app.innerHTML = `
    ${siteHeader("print")}
    <main>
      <section class="print-hero">
        <div class="print-bg"></div>
        <div class="print-inner">
          <span class="chip">3D Printing Services</span>
          <h1>Bring Your <span class="accent">Ideas to Life</span> in 3D</h1>
          <p>Upload your STL file, choose your material, and get an instant quote. Professional-grade 3D printing with fast turnaround.</p>
          <div class="cta-row center-row">
            <a class="btn primary" href="#/3d-printing" data-scroll="quote">Start Your Order</a>
            <a class="btn" href="#/3d-printing" data-scroll="pricing">View Pricing</a>
          </div>
          <div class="stat-row">
            <span><b>20+</b>Materials</span>
            <span><b>24h</b>Turnaround</span>
            <span><b>99.8%</b>Quality</span>
          </div>
        </div>
      </section>
      <section class="section center">
        <h2 class="section-title"><span class="accent">Instant Quote</span> Calculator</h2>
        <p class="lead">Configure your print settings and get an instant price estimate.</p>
        <div id="quote" class="quote-grid text-left">
          <form class="card form-stack">
            <h3>Configure Print</h3>
            <label>Material
              <select id="material">
                <option data-rate=".04">PLA - $0.04/cm3</option>
                <option data-rate=".06">ABS - $0.06/cm3</option>
                <option data-rate=".05">PETG - $0.05/cm3</option>
                <option data-rate=".08">Nylon - $0.08/cm3</option>
              </select>
            </label>
            <label>Quality
              <select id="quality">
                <option value="1">Standard (0.2mm)</option>
                <option value="1.35">High (0.1mm)</option>
                <option value="1.65">Ultra (0.05mm)</option>
              </select>
            </label>
            <div class="grid grid-4">
              <label>X<input id="x" value="50"></label>
              <label>Y<input id="y" value="50"></label>
              <label>Z<input id="z" value="50"></label>
              <label>Qty<input id="qty" value="1"></label>
            </div>
          </form>
          <aside class="card quote-card">
            <h3>Estimated Quote</h3>
            <p>Volume <strong id="volume"></strong></p>
            <p>Estimated Total <strong id="total"></strong></p>
            <button class="btn primary">Proceed to Order</button>
          </aside>
        </div>
      </section>
      <section class="section center">
        <h2 class="section-title">Premium <span class="accent">Materials</span></h2>
        <p class="lead">Choose from 20+ professional-grade materials for any application.</p>
        <div class="grid grid-3 text-left">
          ${["PLA", "ABS", "PETG", "Resin (SLA)", "Nylon", "TPU"].map((m, i) => `
            <article class="card material-card">
              <div class="swatch s${i}"></div>
              <h3>${m}</h3>
              <p>Professional-grade material for prototypes and finished products.</p>
              <span>Easy to print</span>
              <span>High quality</span>
            </article>`).join("")}
        </div>
      </section>
      <section class="section center">
        <h2 class="section-title">Our <span class="accent">Gallery</span></h2>
        <p class="lead">See the quality and vibrancy of our 3D printed products.</p>
        <div class="grid grid-4">
          ${products.slice(0, 4).map((p) => `<div class="media gallery" style="background-image:url('${A}${p}')"></div>`).join("")}
        </div>
      </section>
      <section id="pricing" class="section center">
        <h2 class="section-title">Simple <span class="accent">Pricing</span></h2>
        <p class="lead">Transparent pricing with no hidden fees.</p>
        <div class="grid grid-3 text-left">
          ${["Starter|From $5|PLA & ABS materials|5-day turnaround", "Professional|From $25|All materials available|48-hour turnaround", "Enterprise|Custom|Dedicated manager|Volume discounts"].map(priceCard).join("")}
        </div>
      </section>
    </main>
    ${footer()}`;
  bindCommon();
  bindQuote();
}

function priceCard(raw) {
  const [name, price, a, b] = raw.split("|");
  return `
    <article class="card price-card">
      <h3>${name}</h3>
      <h2>${price}</h2>
      <p>✓ ${a}<br>✓ ${b}<br>✓ Priority support</p>
      <button class="btn ${name === "Professional" ? "primary" : ""}">Get Started</button>
    </article>`;
}

function renderContent() {
  scrollToTop();
  app.className = "theme-dark";
  app.innerHTML = `
    ${siteHeader()}
    <main class="section">
      <section class="content-head">
        <div>
          <p class="lead">Destny - Creation Platform</p>
          <h1 class="page-title">Creations Feed</h1>
          <p class="lead">Explore what is being built across the maker community.</p>
        </div>
        <div class="stats">
          ${["12.4k Creations", "3.8k Makers", "847 Projects", "94 Countries"].map((s) => `
            <div>
              <strong>${s.split(" ")[0]}</strong>
              <span>${s.split(" ").slice(1).join(" ")}</span>
            </div>`).join("")}
        </div>
      </section>
      <div class="filter-row">
        ${["All", "Images", "Videos", "Trending", "Recent"].map((f) => `<button class="btn soft">${f}</button>`).join("")}
      </div>
      <h2>Featured this week</h2>
      <div class="content-masonry">
        ${Array.from({ length: 9 }, (_, i) => `
          <article class="card content-card">
            <div class="media" style="min-height:${220 + (i % 3) * 80}px;background-image:url('${A}${products[i % products.length]}')"></div>
            <div class="caption">
              <span>Content Info</span>
              <span>♡ 512</span>
            </div>
          </article>`).join("")}
      </div>
      <div class="load-more">
        <a class="btn primary" href="#/content-upload">Load More</a>
      </div>
    </main>`;
  bindCommon();
}

function renderUpload() {
  scrollToTop();
  app.className = "theme-dark";
  app.innerHTML = `
    ${siteHeader()}
    <main class="section center">
      <h1 class="page-title">Upload Content</h1>
      <p class="lead">Share a project, image, video, CAD file, or prototype story.</p>
      <section class="quote-grid text-left">
        <form class="card form-stack">
          <h3>Content Details</h3>
          <label>Title<input placeholder="Enter content title"></label>
          <label>Category
            <select>
              <option>Image</option>
              <option>Video</option>
              <option>3D Print</option>
            </select>
          </label>
          <label>Description<textarea placeholder="Describe what you built"></textarea></label>
          <button class="btn primary">Publish</button>
        </form>
        <aside class="card drop-card">
          <div class="dropzone">Drag and drop your file here or click to upload</div>
          <h3>Upload Your File</h3>
          <p>Supported formats: JPG, PNG, MP4, STL, OBJ, STEP</p>
        </aside>
      </section>
    </main>`;
  bindCommon();
}

function renderDashboard(section, sub) {
  scrollToTop();
  app.className = "theme-dark";
  if (section === "settings" && sub) section = `settings-${sub}`;
  const active = section.replace("settings-", "settings");
  app.innerHTML = `
    ${dashHeader(active)}
    <main class="dash-shell dashboard-page">
      ${dashboardTop(active)}
      ${dashView(section)}
    </main>
    ${footer()}`;
  bindCommon();
  bindDashSearch(section);
}

function dashboardTop(section) {
  const current = dashItems.find(([slug]) => slug === section)?.[1] || "Overview";
  return `
    <section class="dashboard-top">
      <div>
        <p class="wire-eyebrow">Operations</p>
        <h1>${current}</h1>
      </div>
      <div class="dashboard-actions">
        <input id="global-search" class="wire-search dash-search-input" placeholder="⌕  Search orders, customers..." autocomplete="off">
        <a class="btn" href="#/content-creation">Creations</a>
      </div>
    </section>
    <nav class="dashboard-tabs">
      ${dashItems.map(([slug, label]) => `<a class="${section === slug ? "active" : ""}" href="#/dashboard/${slug}">${label}</a>`).join("")}
    </nav>`;
}

function dashView(section) {
  const map = {
    overview: overviewView,
    "quote-requests": () => tableView(
      "Requests",
      "Pending Quote Requests",
      "Review new quote submissions and prepare pricing estimates",
      ["Request ID", "Customer", "Material", "Parts", "Deadline", "Status"],
      rows.quotes,
      "Review Quotes"
    ),
    orders: () => tableView(
      "Orders",
      "Order Management",
      "Track confirmed customer orders and production progress",
      ["Order ID", "Customer", "Status", "Material", "Total", "Deadline"],
      rows.orders,
      "Manage Orders"
    ),
    "print-jobs": () => tableView(
      "Jobs",
      "Print Job Management",
      "Track and manage print jobs across all printers.",
      ["Job ID", "Order ID", "Printer", "Material", "Status", "Duration"],
      rows.jobs,
      "Create Print Job"
    ),
    files: () => tableView(
      "Files",
      "File Management",
      "Organize print files and customer uploads.",
      ["File", "Type", "Customer", "Updated"],
      rows.files,
      "Upload File"
    ),
    customers: () => tableView(
      "Customers",
      "Customer Management",
      "View registered customers, order counts, and lifecycle status.",
      ["Customer", "Orders", "Revenue", "Status"],
      rows.customers,
      "Add Customer"
    ),
    inventory: inventoryView,
    printers: printersView,
    analytics: analyticsView,
    notifications: () => simpleList("Notifications", "Notifications", [
      "New quote request received from John Doe",
      "Print job PJ-204 started on Printer-2",
      "Order ORD-118 marked as completed",
      "PLA material stock updated",
    ]),
    settings: settingsView,
    "settings-general": () => settingsDetail("General Settings"),
    "settings-pricing": () => settingsDetail("Pricing Settings"),
    "settings-notifications": () => settingsDetail("Notification Settings"),
    "settings-user-roles": () => settingsDetail("User Roles"),
  };
  return (map[section] || map.overview)();
}

function overviewView() {
  const cards = [
    ["▱", "Total orders this month", "See all orders across your operation"],
    ["▭", "Active print jobs running", "Monitor jobs currently in production"],
    ["✓", "Completed orders delivered", "Review finished work and customer satisfaction"],
    ["▣", "Pending Quotes", "Review and respond to new quote submissions"],
    ["♟", "Total Customers", "View all registered customers"],
    ["▤", "Revenue This Month", "Track total sales performance"],
  ];
  return `
    <section class="dashboard-hero center">
      <p class="wire-eyebrow">Operations</p>
      <h1>Your business at a glance</h1>
      <p>Track orders, jobs, inventory, customers, and revenue in real time.</p>
    </section>
    <section class="grid metric-grid" id="searchable-cards">
      ${cards.map(([icon, title, copy]) => `
        <article class="wire-card metric-card" data-search="${title.toLowerCase()} ${copy.toLowerCase()}">
          <div class="wire-icon">${icon}</div>
          <h3>${title}</h3>
          <p>${copy}</p>
          <a>View</a>
        </article>`).join("")}
    </section>
    <section class="dashboard-hero center">
      <p class="wire-eyebrow">Status</p>
      <h2>Printer Status</h2>
      <p>Monitor current printer activity and availability.</p>
    </section>
    <section class="wire-split">
      <div class="wire-img"></div>
      <div>
        <p class="wire-eyebrow">Machine status and readiness</p>
        <h3>Each printer shows its current state. Available machines stand ready. Busy units are running jobs.</h3>
        <button>View Printers</button>
      </div>
    </section>
    ${inventoryView()}
    ${simpleList("Activity", "Recent Activity", [
      "New quote request received from John Doe",
      "Print job PJ-204 started on Printer-2",
      "Order ORD-118 marked as Completed",
    ])}`;
}

function inventoryView() {
  return `
    <section class="dashboard-hero center">
      <p class="wire-eyebrow">Alerts</p>
      <h2>Material Inventory Alerts</h2>
      <p>Monitor stock across all printing materials.</p>
    </section>
    <section class="inventory-list" id="searchable-inventory">
      ${rows.inventory.map(([m, title, copy]) => `
        <article class="inventory-row" data-search="${m.toLowerCase()} ${title.toLowerCase()} ${copy.toLowerCase()}">
          <div class="material">${m}</div>
          <div class="detail">
            <div class="wire-icon">▱</div>
            <h3>${title}</h3>
            <p>${copy}</p>
            <button>Restock</button>
            <a>View Inventory ›</a>
          </div>
        </article>`).join("")}
    </section>`;
}

function tableView(eyebrow, title, desc, heads, data, action) {
  return `
    <section class="dashboard-hero">
      <p class="wire-eyebrow">${eyebrow}</p>
      <h1>${title}</h1>
      <p>${desc}</p>
      <div class="data-toolbar">
        <input id="table-search" class="wire-search dash-search-input" placeholder="⌕  Search..." autocomplete="off">
        <button>${action}</button>
      </div>
      <div id="no-results" class="no-results" style="display:none">No results match your search.</div>
      <table class="wire-table" id="searchable-table">
        <thead>
          <tr>
            ${heads.map((h) => `<th>${h}</th>`).join("")}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${data.map((r) => `<tr data-search="${r.join(" ").toLowerCase()}">${r.map((c) => `<td>${c}</td>`).join("")}<td>...</td></tr>`).join("")}
        </tbody>
      </table>
    </section>`;
}

function printersView() {
  return `
    <section class="dashboard-hero">
      <p class="wire-eyebrow">Printers</p>
      <h1>Printers</h1>
      <p>Monitor current printer activity and availability.</p>
      <div class="grid grid-2" id="searchable-cards">
        ${rows.printers.map((p) => `
          <article class="wire-card" data-search="${p.join(" ").toLowerCase()}">
            <h3>${p[0]}</h3>
            <p>${p[1]}</p>
            <strong>${p[2]}</strong>
            <p>${p[3]}</p>
          </article>`).join("")}
      </div>
    </section>`;
}

function analyticsView() {
  return `
    <section class="dashboard-hero">
      <p class="wire-eyebrow">Analytics</p>
      <h1>Analytics</h1>
      <p>Track performance across revenue, orders, customers, and printer utilization.</p>
      <div class="wire-card chart">
        ${[44, 62, 58, 74, 88, 69, 96].map((h) => `<span style="height:${h}%"></span>`).join("")}
      </div>
    </section>`;
}

function settingsView() {
  return `
    <section class="dashboard-hero">
      <p class="wire-eyebrow">Settings</p>
      <h1>Settings</h1>
      <p>Manage general preferences, pricing, notifications, and team roles.</p>
      <div class="grid grid-2" id="searchable-cards">
        ${["general", "pricing", "notifications", "user-roles"].map((s) => `
          <a class="wire-card" href="#/dashboard/settings/${s}" data-search="${s} settings">
            <h3>${s.replace("-", " ")} settings</h3>
            <p>Configure options for your operation.</p>
            <span>Manage ›</span>
          </a>`).join("")}
      </div>
    </section>`;
}

function settingsDetail(title) {
  return `
    <section class="dashboard-hero">
      <p class="wire-eyebrow">Settings</p>
      <h1>${title}</h1>
      <p>Update the controls shown in the wireframes.</p>
      <form class="wire-card form-stack">
        <label>Name<input></label>
        <label>Default value<input></label>
        <label>Status
          <select><option>Enabled</option></select>
        </label>
        <button>Save Changes</button>
      </form>
    </section>`;
}

function simpleList(eyebrow, title, items) {
  return `
    <section class="list-section">
      <p class="wire-eyebrow">${eyebrow}</p>
      <h2>${title}</h2>
      <p>${items.map((i) => `• ${i}`).join("<br>")}</p>
      <button>View</button>
    </section>`;
}

// ── Search binding ──────────────────────────────────────────────────────────

function bindDashSearch(section) {
  // Table search (quote-requests, orders, print-jobs, files, customers)
  const tableInput = document.getElementById("table-search");
  if (tableInput) {
    tableInput.addEventListener("input", () => {
      const q = tableInput.value.trim().toLowerCase();
      const tbody = document.querySelector("#searchable-table tbody");
      const noResults = document.getElementById("no-results");
      if (!tbody) return;
      let visible = 0;
      tbody.querySelectorAll("tr").forEach((row) => {
        const match = !q || row.dataset.search.includes(q);
        row.style.display = match ? "" : "none";
        if (match) visible++;
      });
      if (noResults) noResults.style.display = visible === 0 && q ? "" : "none";
      // Sync global search bar value
      const global = document.getElementById("global-search");
      if (global && global.value !== tableInput.value) global.value = tableInput.value;
    });
  }

  // Global search bar — drives table-search or card/inventory search
  const globalInput = document.getElementById("global-search");
  if (globalInput) {
    globalInput.addEventListener("input", () => {
      const q = globalInput.value.trim().toLowerCase();

      // If a local table search exists, delegate to it
      const tableInp = document.getElementById("table-search");
      if (tableInp) {
        tableInp.value = globalInput.value;
        tableInp.dispatchEvent(new Event("input"));
        return;
      }

      // Cards (overview metrics, printers, settings)
      document.querySelectorAll("#searchable-cards [data-search]").forEach((card) => {
        card.style.display = !q || card.dataset.search.includes(q) ? "" : "none";
      });

      // Inventory rows
      document.querySelectorAll("#searchable-inventory [data-search]").forEach((row) => {
        row.style.display = !q || row.dataset.search.includes(q) ? "" : "none";
      });
    });
  }
}

function bindQuote() {
  const update = () => {
    const rate = Number(document.querySelector("#material")?.selectedOptions[0]?.dataset.rate || 0.04);
    const quality = Number(document.querySelector("#quality")?.value || 1);
    const x = Math.max(1, Number(document.querySelector("#x")?.value || 50));
    const y = Math.max(1, Number(document.querySelector("#y")?.value || 50));
    const z = Math.max(1, Number(document.querySelector("#z")?.value || 50));
    const qty = Math.max(1, Number(document.querySelector("#qty")?.value || 1));
    const volume = (x * y * z) / 1000;
    document.querySelector("#volume").textContent = `${volume.toFixed(1)} cm3`;
    document.querySelector("#total").textContent = `$${Math.max(5, volume * rate * quality * qty).toFixed(2)}`;
  };
  document.querySelectorAll("#material,#quality,#x,#y,#z,#qty").forEach((el) => el.addEventListener("input", update));
  update();
}

function bindCommon() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) toggle.addEventListener("click", () => nav.classList.toggle("open"));

  document.querySelectorAll('a[href="#/3d-printing"]').forEach((link) => {
    link.addEventListener("click", () => {
      const current = location.hash.replace(/^#\/?/, "").split("/")[0] || "home";
      if (current === "3d-printing" && !link.dataset.scroll) {
        scrollToTop();
      }
    });
  });
  document.querySelectorAll('a[href="#/home"]').forEach((link) => {
    link.addEventListener("click", () => {
      const current = location.hash.replace(/^#\/?/, "").split("/")[0] || "home";
      if (current === "home") {
        scrollToTop();
      }
    });
  });

  document.querySelectorAll("[data-scroll]").forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.dataset.scroll;
      const linkPage = link.getAttribute("href")?.replace(/^#\/?/, "").split("/")[0] || "home";
      const currentPage = location.hash.replace(/^#\/?/, "").split("/")[0] || "home";
      const samePage = linkPage === currentPage;

      if (samePage) {
        e.preventDefault();
        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
      } else {
        sessionStorage.setItem("scrollTo", targetId);
      }
    });
  });

  const pendingScroll = sessionStorage.getItem("scrollTo");
  if (pendingScroll) {
    sessionStorage.removeItem("scrollTo");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.getElementById(pendingScroll)?.scrollIntoView({ behavior: "smooth" });
      });
    });
  }
}

window.addEventListener("hashchange", route);
window.addEventListener("DOMContentLoaded", route);