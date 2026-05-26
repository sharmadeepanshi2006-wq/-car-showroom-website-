/* ========================================
   LUXMOTORS — Main JavaScript
   ======================================== */

// ==========================================
// CAR DATA (12+ vehicles)
// ==========================================
const carsData = [{
        id: 1,
        name: "AMG GT 63",
        brand: "Mercedes-Benz",
        type: "Sports",
        price: 165000,
        year: 2025,
        mileage: "1,200 mi",
        fuel: "Petrol",
        transmission: "Automatic",
        hp: "577 HP",
        topSpeed: "196 mph",
        acceleration: "3.2s 0-60",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80",
            "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&q=80",
            "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&q=80"
        ],
        badge: "New",
        description: "The Mercedes-AMG GT 63 is the pinnacle of performance luxury — a hand-crafted masterpiece that combines breathtaking speed with uncompromising comfort. Its twin-turbo V8 delivers exhilarating power while the interior envelops you in premium materials.",
        features: ["Adaptive Air Suspension", "AMG Performance Exhaust", "Burmester 3D Sound", "360° Camera", "Heated & Cooled Seats", "Head-Up Display", "Ambient Lighting", "Wireless Charging"]
    },
    {
        id: 2,
        name: "M4 Competition",
        brand: "BMW",
        type: "Coupe",
        price: 82000,
        year: 2025,
        mileage: "3,500 mi",
        fuel: "Petrol",
        transmission: "Automatic",
        hp: "503 HP",
        topSpeed: "180 mph",
        acceleration: "3.8s 0-60",
        image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=600&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&q=80",
            "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80",
            "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?w=800&q=80"
        ],
        badge: "Popular",
        description: "The BMW M4 Competition redefines the sports coupe segment with its aggressive stance, track-ready performance, and cutting-edge technology. The twin-turbo inline-six delivers thrilling acceleration.",
        features: ["M Carbon Bucket Seats", "M Drive Professional", "Harman Kardon Audio", "Adaptive LED Headlights", "M Sport Differential", "Carbon Fiber Roof", "Live Cockpit Pro", "Parking Assistant"]
    },
    {
        id: 3,
        name: "911 Turbo S",
        brand: "Porsche",
        type: "Sports",
        price: 230000,
        year: 2025,
        mileage: "800 mi",
        fuel: "Petrol",
        transmission: "PDK",
        hp: "640 HP",
        topSpeed: "205 mph",
        acceleration: "2.6s 0-60",
        image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=600&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&q=80",
            "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80",
            "https://images.unsplash.com/photo-1611859266238-4b98091d9d9b?w=800&q=80"
        ],
        badge: "Exclusive",
        description: "The Porsche 911 Turbo S is the ultimate expression of everyday supercar performance. With its flat-six twin-turbo engine and legendary all-wheel drive, it delivers physics-defying acceleration.",
        features: ["PASM Sport Suspension", "Sport Chrono Package", "Bose Surround Sound", "Rear-Axle Steering", "Ceramic Composite Brakes", "Sport Seats Plus", "Porsche Active Aero", "Night Vision Assist"]
    },
    {
        id: 4,
        name: "Model S Plaid",
        brand: "Tesla",
        type: "Electric",
        price: 108000,
        year: 2025,
        mileage: "2,100 mi",
        fuel: "Electric",
        transmission: "Single-Speed",
        hp: "1,020 HP",
        topSpeed: "200 mph",
        acceleration: "1.99s 0-60",
        image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80",
            "https://images.unsplash.com/photo-1536700503339-1e4b06520771?w=800&q=80",
            "https://images.unsplash.com/photo-1554744512-d6c603f27c54?w=800&q=80"
        ],
        badge: "Electric",
        description: "The Tesla Model S Plaid is the quickest production car ever made. With tri-motor all-wheel drive and an ultra-responsive powertrain, it delivers instant torque and zero emissions performance.",
        features: ["Full Self-Driving", "17\" Cinematic Display", "22-Speaker Audio", "Glass Roof", "Autopilot", "Over-the-Air Updates", "Yoke Steering", "HEPA Filtration"]
    },
    {
        id: 5,
        name: "RS e-tron GT",
        brand: "Audi",
        type: "Electric",
        price: 147000,
        year: 2025,
        mileage: "1,800 mi",
        fuel: "Electric",
        transmission: "2-Speed",
        hp: "637 HP",
        topSpeed: "155 mph",
        acceleration: "3.1s 0-60",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80",
            "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800&q=80",
            "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=800&q=80"
        ],
        badge: "New",
        description: "The Audi RS e-tron GT combines Audi's legendary Vorsprung mit Technik with zero-emissions electric performance. Its stunning design and advanced technology make it a head-turner on every road.",
        features: ["Adaptive Air Suspension", "Matrix LED Headlights", "Bang & Olufsen Sound", "Virtual Cockpit Plus", "Quattro AWD", "Carbon Ceramic Brakes", "Head-Up Display", "Massage Seats"]
    },
    {
        id: 6,
        name: "F8 Tributo",
        brand: "Ferrari",
        type: "Sports",
        price: 320000,
        year: 2024,
        mileage: "450 mi",
        fuel: "Petrol",
        transmission: "DCT",
        hp: "710 HP",
        topSpeed: "211 mph",
        acceleration: "2.9s 0-60",
        image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=80",
            "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=800&q=80",
            "https://images.unsplash.com/photo-1621135802920-133df287f89c?w=800&q=80"
        ],
        badge: "Exclusive",
        description: "The Ferrari F8 Tributo is a tribute to Ferrari's most powerful V8 ever. With aerodynamic mastery and the roar of Italian engineering, it delivers a driving experience like no other.",
        features: ["F1-Derived Aerodynamics", "Side Slip Control", "JBL Professional Audio", "Carbon Fiber Racing Seats", "Ferrari Dynamic Enhancer", "Scuderia Shields", "Telemetry System", "Suspension Control"]
    },
    {
        id: 7,
        name: "Huracán EVO",
        brand: "Lamborghini",
        type: "Sports",
        price: 275000,
        year: 2024,
        mileage: "900 mi",
        fuel: "Petrol",
        transmission: "DCT",
        hp: "631 HP",
        topSpeed: "202 mph",
        acceleration: "2.9s 0-60",
        image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80",
            "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=800&q=80",
            "https://images.unsplash.com/photo-1621135802920-133df287f89c?w=800&q=80"
        ],
        badge: "Hot",
        description: "The Lamborghini Huracán EVO is the evolution of the most successful Lamborghini V10 ever. With rear-wheel steering and torque vectoring, it delivers razor-sharp handling and breathtaking speed.",
        features: ["LDVI System", "Lamborghini Dynamic Steering", "Sensonum Audio", "Full-LED Headlights", "CCM Brakes", "ALA 2.0 Aero", "HMI Touchscreen", "Telemetry"]
    },
    {
        id: 8,
        name: "Ghost",
        brand: "Rolls-Royce",
        type: "Sedan",
        price: 345000,
        year: 2025,
        mileage: "600 mi",
        fuel: "Petrol",
        transmission: "Automatic",
        hp: "563 HP",
        topSpeed: "155 mph",
        acceleration: "4.6s 0-60",
        image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=600&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1563720223185-11003d516935?w=800&q=80",
            "https://images.unsplash.com/photo-1631295868223-63265b40d9e4?w=800&q=80",
            "https://images.unsplash.com/photo-1632245889029-e406faaa34cd?w=800&q=80"
        ],
        badge: "Luxury",
        description: "The Rolls-Royce Ghost is the post-opulent luxury sedan redefined. Its planar suspension system delivers a magic carpet ride while the hand-crafted interior sets new standards in opulence.",
        features: ["Planar Suspension", "Starlight Headliner", "Bespoke Audio", "Illuminated Fascia", "Rear Theater", "Champagne Cooler", "Micro-Environment Purifier", "Self-Closing Doors"]
    },
    {
        id: 9,
        name: "X7 M60i",
        brand: "BMW",
        type: "SUV",
        price: 112000,
        year: 2025,
        mileage: "4,200 mi",
        fuel: "Petrol",
        transmission: "Automatic",
        hp: "523 HP",
        topSpeed: "155 mph",
        acceleration: "4.5s 0-60",
        image: "https://images.unsplash.com/photo-1619682817481-e994891cd1f5?w=600&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1619682817481-e994891cd1f5?w=800&q=80",
            "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80",
            "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?w=800&q=80"
        ],
        badge: "Popular",
        description: "The BMW X7 M60i is the ultimate luxury SUV with M Performance DNA. Spacious, powerful, and loaded with technology, it combines versatility with exhilarating driving dynamics.",
        features: ["xDrive AWD", "Air Suspension", "Panoramic Sky Lounge", "Bowers & Wilkins Sound", "Driving Assistant Pro", "Executive Lounge Seating", "Gesture Control", "Wireless Charging"]
    },
    {
        id: 10,
        name: "Q8 e-tron",
        brand: "Audi",
        type: "SUV",
        price: 78000,
        year: 2025,
        mileage: "5,100 mi",
        fuel: "Electric",
        transmission: "Single-Speed",
        hp: "402 HP",
        topSpeed: "124 mph",
        acceleration: "5.6s 0-60",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80",
            "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800&q=80",
            "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=800&q=80"
        ],
        badge: "Electric",
        description: "The Audi Q8 e-tron is the electric SUV that proves zero-emissions luxury is here. With a spacious interior, long range, and Quattro capability, it's perfect for modern families who value sustainability.",
        features: ["Quattro AWD", "Matrix LED Headlights", "Bang & Olufsen 3D Sound", "Virtual Mirrors", "Predictive Route Planning", "Adaptive Cruise", "Park Assist Plus", "Heated Steering"]
    },
    {
        id: 11,
        name: "GLE 63 AMG",
        brand: "Mercedes-Benz",
        type: "SUV",
        price: 125000,
        year: 2025,
        mileage: "2,900 mi",
        fuel: "Petrol",
        transmission: "Automatic",
        hp: "603 HP",
        topSpeed: "174 mph",
        acceleration: "3.7s 0-60",
        image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=600&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=800&q=80",
            "https://images.unsplash.com/photo-1521401830889-4a04a42cc6f6?w=800&q=80",
            "https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?w=800&q=80"
        ],
        badge: "New",
        description: "The Mercedes-AMG GLE 63 S is a performance SUV that rewrites the rules. Its handcrafted AMG twin-turbo V8 delivers supercar performance wrapped in the practicality of an SUV.",
        features: ["AMG Active Ride Control", "E-Active Body Control", "Burmester Surround Sound", "MBUX Infotainment", "AMG Night Package", "Panoramic Roof", "Multibeam LED", "Trailer Assist"]
    },
    {
        id: 12,
        name: "Cayenne Turbo GT",
        brand: "Porsche",
        type: "SUV",
        price: 195000,
        year: 2025,
        mileage: "1,500 mi",
        fuel: "Petrol",
        transmission: "Tiptronic",
        hp: "631 HP",
        topSpeed: "186 mph",
        acceleration: "3.1s 0-60",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80",
            "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&q=80",
            "https://images.unsplash.com/photo-1611859266238-4b98091d9d9b?w=800&q=80"
        ],
        badge: "Hot",
        description: "The Porsche Cayenne Turbo GT is the most powerful Cayenne ever. It combines track-bred performance with everyday versatility, making it the ultimate performance SUV for enthusiasts.",
        features: ["PASM Active Suspension", "Sport Chrono", "Burmester 3D Audio", "Rear-Axle Steering", "PCCB Brakes", "Sport Seats Plus", "Porsche InnoDrive", "Surround View"]
    }
];

// ==========================================
// UTILITY FUNCTIONS
// ==========================================
function formatPrice(price) {
    return "$" + price.toLocaleString();
}

function getUrlParam(param) {
    return new URLSearchParams(window.location.search).get(param);
}

// ==========================================
// RENDER CAR CARD
// ==========================================
function renderCarCard(car) {
    return `
    <div class="car-card fade-in" onclick="window.location.href='car-detail.html?id=${car.id}'">
      <div class="car-card-image">
        <img src="${car.image}" alt="${car.brand} ${car.name}" loading="lazy">
        <span class="car-card-badge">${car.badge}</span>
      </div>
      <div class="car-card-body">
        <h3>${car.name}</h3>
        <div class="car-brand">${car.brand} · ${car.year}</div>
        <div class="car-specs">
          <span class="car-spec"><span class="spec-icon">⚡</span> ${car.hp}</span>
          <span class="car-spec"><span class="spec-icon">⚙️</span> ${car.transmission}</span>
          <span class="car-spec"><span class="spec-icon">⛽</span> ${car.fuel}</span>
        </div>
        <div class="car-card-footer">
          <div class="car-price">${formatPrice(car.price)}</div>
          <button class="view-btn">View Details</button>
        </div>
      </div>
    </div>
  `;
}

// ==========================================
// HOMEPAGE — Featured Cars
// ==========================================
function initFeaturedCars() {
    const grid = document.getElementById("featuredCarsGrid");
    if (!grid) return;
    const featured = carsData.slice(0, 6);
    grid.innerHTML = featured.map(renderCarCard).join("");
}

// ==========================================
// HOMEPAGE — Particles
// ==========================================
function initParticles() {
    const container = document.getElementById("particles");
    if (!container) return;
    for (let i = 0; i < 30; i++) {
        const p = document.createElement("div");
        p.classList.add("particle");
        p.style.left = Math.random() * 100 + "%";
        p.style.animationDelay = Math.random() * 8 + "s";
        p.style.animationDuration = (6 + Math.random() * 6) + "s";
        p.style.width = (2 + Math.random() * 3) + "px";
        p.style.height = p.style.width;
        container.appendChild(p);
    }
}

// ==========================================
// HOMEPAGE — Testimonials Slider
// ==========================================
function initTestimonialsSlider() {
    const track = document.getElementById("testimonialsTrack");
    const dotsContainer = document.getElementById("sliderDots");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    if (!track || !dotsContainer) return;

    const cards = track.querySelectorAll(".testimonial-card");
    let current = 0;
    const total = cards.length;

    // Create dots
    for (let i = 0; i < total; i++) {
        const dot = document.createElement("div");
        dot.classList.add("slider-dot");
        if (i === 0) dot.classList.add("active");
        dot.addEventListener("click", () => goTo(i));
        dotsContainer.appendChild(dot);
    }

    function goTo(index) {
        current = index;
        track.style.transform = `translateX(-${current * 100}%)`;
        dotsContainer.querySelectorAll(".slider-dot").forEach((d, i) => {
            d.classList.toggle("active", i === current);
        });
    }

    if (prevBtn) prevBtn.addEventListener("click", () => goTo((current - 1 + total) % total));
    if (nextBtn) nextBtn.addEventListener("click", () => goTo((current + 1) % total));

    // Auto-slide every 5 seconds
    setInterval(() => goTo((current + 1) % total), 5000);
}

// ==========================================
// INVENTORY PAGE — Filter & Sort
// ==========================================
function initInventoryPage() {
    const grid = document.getElementById("inventoryGrid");
    const resultsCount = document.getElementById("resultsCount");
    const sortSelect = document.getElementById("sortSelect");
    const priceRange = document.getElementById("priceRange");
    const priceValue = document.getElementById("priceValue");
    if (!grid) return;

    function getFilters() {
        const brands = [];
        const types = [];
        document.querySelectorAll('[data-filter="brand"]:checked').forEach(cb => brands.push(cb.value));
        document.querySelectorAll('[data-filter="type"]:checked').forEach(cb => types.push(cb.value));
        const maxPrice = priceRange ? parseInt(priceRange.value) : 500000;
        return { brands, types, maxPrice };
    }

    function filterAndRender() {
        const { brands, types, maxPrice } = getFilters();
        let filtered = carsData.filter(car => {
            if (brands.length > 0 && !brands.includes(car.brand)) return false;
            if (types.length > 0 && !types.includes(car.type)) return false;
            if (car.price > maxPrice) return false;
            return true;
        });

        // Sort
        const sort = sortSelect ? sortSelect.value : "default";
        if (sort === "price-low") filtered.sort((a, b) => a.price - b.price);
        if (sort === "price-high") filtered.sort((a, b) => b.price - a.price);
        if (sort === "name-az") filtered.sort((a, b) => a.name.localeCompare(b.name));
        if (sort === "year-new") filtered.sort((a, b) => b.year - a.year);

        grid.innerHTML = filtered.length > 0 ?
            filtered.map(renderCarCard).join("") :
            '<p style="grid-column:1/-1; text-align:center; color:var(--text-muted); padding:60px 0; font-size:1.1rem;">No vehicles match your filters. Try adjusting your criteria.</p>';

        if (resultsCount) resultsCount.textContent = filtered.length;

        // Re-observe for scroll animations
        initScrollAnimations();
    }

    // Event listeners
    document.querySelectorAll('[data-filter]').forEach(cb => cb.addEventListener("change", filterAndRender));
    if (sortSelect) sortSelect.addEventListener("change", filterAndRender);
    if (priceRange) {
        priceRange.addEventListener("input", () => {
            if (priceValue) priceValue.textContent = "$" + parseInt(priceRange.value).toLocaleString();
            filterAndRender();
        });
    }

    // Initial render
    filterAndRender();
}

// ==========================================
// CAR DETAIL PAGE
// ==========================================
function initCarDetailPage() {
    const container = document.getElementById("carDetail");
    if (!container) return;

    const carId = parseInt(getUrlParam("id")) || 1;
    const car = carsData.find(c => c.id === carId) || carsData[0];

    // Update page title
    document.title = `${car.brand} ${car.name} — LuxMotors`;

    const specsItems = [
        { icon: "⚡", label: "Power", value: car.hp },
        { icon: "🏁", label: "Top Speed", value: car.topSpeed },
        { icon: "⏱️", label: "0-60 mph", value: car.acceleration },
        { icon: "⚙️", label: "Transmission", value: car.transmission },
        { icon: "⛽", label: "Fuel", value: car.fuel },
        { icon: "📅", label: "Year", value: car.year },
        { icon: "🛣️", label: "Mileage", value: car.mileage },
        { icon: "🏷️", label: "Type", value: car.type }
    ];

    container.innerHTML = `
    <div class="detail-gallery fade-in-left">
      <div class="detail-main-image">
        <img src="${car.gallery[0]}" alt="${car.brand} ${car.name}" id="mainImage">
      </div>
      <div class="detail-thumbnails">
        ${car.gallery.map((img, i) => `
          <div class="detail-thumbnail ${i === 0 ? 'active' : ''}" onclick="changeImage('${img}', this)">
            <img src="${img}" alt="View ${i + 1}" loading="lazy">
          </div>
        `).join("")}
      </div>
    </div>
    <div class="detail-info fade-in-right">
      <span class="car-brand-tag">${car.brand}</span>
      <h1>${car.name}</h1>
      <div class="detail-price">${formatPrice(car.price)}</div>

      <div class="detail-specs-grid">
        ${specsItems.map(s => `
          <div class="detail-spec-item">
            <span class="spec-icon">${s.icon}</span>
            <div class="spec-info">
              <label>${s.label}</label>
              <span>${s.value}</span>
            </div>
          </div>
        `).join("")}
      </div>

      <div class="detail-description">
        <h3>About This Vehicle</h3>
        <p>${car.description}</p>
      </div>

      <div class="detail-features">
        <h3>Key Features</h3>
        <div class="features-list">
          ${car.features.map(f => `
            <div class="feature-item">
              <span class="check-icon">✓</span>
              <span>${f}</span>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="detail-actions">
        <a href="contact.html" class="btn btn-primary">Inquire Now</a>
        <a href="contact.html" class="btn btn-outline">Book Test Drive</a>
      </div>
    </div>
  `;

  // Similar cars
  const similarGrid = document.getElementById("similarCarsGrid");
  if (similarGrid) {
    const similar = carsData.filter(c => c.id !== car.id && (c.type === car.type || c.brand === car.brand)).slice(0, 3);
    const fallback = similar.length > 0 ? similar : carsData.filter(c => c.id !== car.id).slice(0, 3);
    similarGrid.innerHTML = fallback.map(renderCarCard).join("");
  }

  initScrollAnimations();
}

// Gallery image swap
function changeImage(src, thumb) {
  const mainImage = document.getElementById("mainImage");
  if (mainImage) mainImage.src = src;
  document.querySelectorAll(".detail-thumbnail").forEach(t => t.classList.remove("active"));
  if (thumb) thumb.classList.add("active");
}

// ==========================================
// CONTACT FORM VALIDATION
// ==========================================
function initContactForm() {
  const form = document.getElementById("contactForm");
  const message = document.getElementById("formMessage");
  if (!form) return;

  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const email = document.getElementById("email").value.trim();
    const msg = document.getElementById("message").value.trim();

    if (!firstName || !lastName || !email || !msg) {
      message.className = "form-message error";
      message.textContent = "Please fill in all required fields.";
      message.style.display = "block";
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      message.className = "form-message error";
      message.textContent = "Please enter a valid email address.";
      message.style.display = "block";
      return;
    }

    // Simulate success
    message.className = "form-message success";
    message.textContent = "Thank you, " + firstName + "! Your message has been sent. We'll get back to you within 24 hours.";
    message.style.display = "block";
    form.reset();

    setTimeout(() => {
      message.style.display = "none";
    }, 6000);
  });
}

// ==========================================
// NAVBAR
// ==========================================
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  // Scroll effect
  if (navbar && !navbar.classList.contains("scrolled")) {
    window.addEventListener("scroll", () => {
      navbar.classList.toggle("scrolled", window.scrollY > 50);
    });
  }

  // Mobile menu
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navLinks.classList.remove("open");
      });
    });
  }
}

// ==========================================
// SCROLL ANIMATIONS — Intersection Observer
// ==========================================
function initScrollAnimations() {
  const els = document.querySelectorAll(".fade-in, .fade-in-left, .fade-in-right");
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });

  els.forEach(el => {
    if (!el.classList.contains("visible")) {
      observer.observe(el);
    }
  });
}

// ==========================================
// COUNTER ANIMATION (hero stats)
// ==========================================
function animateCounters() {
  const stats = document.querySelectorAll(".stat-item h3");
  if (!stats.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const text = target.textContent;
        const num = parseInt(text.replace(/[^0-9]/g, ""));
        const suffix = text.replace(/[0-9]/g, "");
        let current = 0;
        const step = Math.ceil(num / 60);
        const timer = setInterval(() => {
          current += step;
          if (current >= num) {
            current = num;
            clearInterval(timer);
          }
          target.textContent = current + suffix;
        }, 25);
        observer.unobserve(target);
      }
    });
  }, { threshold: 0.5 });

  stats.forEach(s => observer.observe(s));
}

// ==========================================
// NEWSLETTER FORM
// ==========================================
function initNewsletter() {
  const form = document.getElementById("newsletterForm");
  if (!form) return;
  form.addEventListener("submit", function(e) {
    e.preventDefault();
    const input = form.querySelector("input");
    if (input && input.value.trim()) {
      alert("Thanks for subscribing! 🎉");
      input.value = "";
    }
  });
}

// ==========================================
// INIT ALL
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initParticles();
  initFeaturedCars();
  initTestimonialsSlider();
  initInventoryPage();
  initCarDetailPage();
  initContactForm();
  initNewsletter();
  initScrollAnimations();
  animateCounters();
});