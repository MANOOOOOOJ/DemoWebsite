// Triumph Modern Luxury Website Logic

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initHeroSlideshow();
  initAeroCanvas();
  initShowroomConfig();
  initScrollObserver();
  initNavActiveState();
  initModalHandlers();
  initThree3DShowcase();
  initDealershipLocator();
  registerServiceWorker();
});

// ==========================================
// 1. Minimalist Preloader
// ==========================================
function initPreloader() {
  const preloader = document.getElementById('preloader');
  
  // Fade out preloader after brand fade animation ends
  setTimeout(() => {
    preloader.classList.add('fade-out');
    document.body.classList.remove('loading');
  }, 2200);
}

// ==========================================
// 2. Cinematic Hero Slideshow Loop
// ==========================================
function initHeroSlideshow() {
  const slides = document.querySelectorAll('.hero-slide');
  const indicators = document.querySelectorAll('.indicator');
  const slideDuration = 7000; // 7 seconds
  let currentSlide = 0;
  let slideInterval = null;

  function setSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(ind => ind.classList.remove('active'));
    
    // Trigger reset of fill animation
    const activeFill = indicators[index].querySelector('.indicator-fill');
    if (activeFill) {
      activeFill.style.width = '0%';
      // Force repaint
      activeFill.offsetHeight;
    }

    slides[index].classList.add('active');
    indicators[index].classList.add('active');
    currentSlide = index;
  }

  function nextSlide() {
    let next = (currentSlide + 1) % slides.length;
    setSlide(next);
  }

  function startAutoplay() {
    if (slideInterval) clearInterval(slideInterval);
    
    // Animate active indicator fill first
    const activeFill = indicators[currentSlide].querySelector('.indicator-fill');
    if (activeFill) activeFill.style.width = '100%';

    slideInterval = setInterval(() => {
      nextSlide();
      // Re-trigger indicator fill
      indicators.forEach(ind => {
        const fill = ind.querySelector('.indicator-fill');
        if (fill) fill.style.width = '0%';
      });
      const currentFill = indicators[currentSlide].querySelector('.indicator-fill');
      if (currentFill) currentFill.style.width = '100%';
    }, slideDuration);
  }

  // Click indicators to jump
  indicators.forEach(ind => {
    ind.addEventListener('click', () => {
      const targetIndex = parseInt(ind.dataset.slide);
      setSlide(targetIndex);
      // Reset timer
      indicators.forEach(i => {
        const fill = i.querySelector('.indicator-fill');
        if (fill) fill.style.width = '0%';
      });
      startAutoplay();
    });
  });

  // Start initial slideshow loop
  setSlide(0);
  startAutoplay();
}

// ==========================================
// 3. Aerodynamic Bezier Ribbon Canvas (Motion Graphic)
// ==========================================
function initAeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = canvas.offsetWidth);
  let height = (canvas.height = canvas.offsetHeight);

  window.addEventListener('resize', () => {
    if (canvas) {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    }
  });

  // Ribbon definition
  class Ribbon {
    constructor(yOffset, colorOpacity, speed) {
      this.yOffset = yOffset;
      this.colorOpacity = colorOpacity;
      this.speed = speed;
      this.time = Math.random() * 100;
      this.points = [];
      this.pointCount = 5;
    }

    update() {
      this.time += this.speed;
      this.points = [];

      // Generate points dynamically based on sine wave to create organic waves
      for (let i = 0; i <= this.pointCount; i++) {
        const x = (i / this.pointCount) * width;
        
        // Base sine wave movement
        const wave = Math.sin(this.time + (i * 0.8)) * 35;
        const wave2 = Math.cos(this.time * 0.5 + i) * 20;
        
        const y = height * this.yOffset + wave + wave2;
        this.points.push({ x, y });
      }
    }

    draw() {
      ctx.beginPath();
      ctx.moveTo(this.points[0].x, this.points[0].y);

      // Connect points with smooth bezier curves
      for (let i = 0; i < this.points.length - 1; i++) {
        const p1 = this.points[i];
        const p2 = this.points[i + 1];
        const xc = (p1.x + p2.x) / 2;
        const yc = (p1.y + p2.y) / 2;
        ctx.quadraticCurveTo(p1.x, p1.y, xc, yc);
      }

      ctx.lineTo(width, this.points[this.points.length - 1].y);

      const themeColor = getComputedStyle(document.documentElement).getPropertyValue('--theme-color').trim() || '#c5a880';
      ctx.strokeStyle = themeColor;
      ctx.globalAlpha = this.colorOpacity;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }

  // Create 3 organic ribbon streams representing airflow
  const ribbons = [
    new Ribbon(0.4, 0.12, 0.008),
    new Ribbon(0.5, 0.08, 0.005),
    new Ribbon(0.6, 0.1, 0.006)
  ];

  function animate() {
    ctx.clearRect(0, 0, width, height);
    ribbons.forEach(ribbon => {
      ribbon.update();
      ribbon.draw();
    });
    requestAnimationFrame(animate);
  }

  animate();
}

// ==========================================
// 4. Showroom Configurator & Counters
// ==========================================
const showroomBikes = {
  street: {
    name: "Street Triple 765",
    desc: "The ultimate street fighter. Built with a Moto2 derived 3-cylinder engine, providing lightning-fast acceleration and agile cornering characteristics.",
    hp: 130,
    torque: 80,
    weight: 188,
    img: "triumph_street_triple.png",
    id: "street-triple-765"
  },
  rocket: {
    name: "Rocket 3 R",
    desc: "Pure muscle roadster. Boasting the world's largest production motorcycle engine (2500cc), delivering incredible torque and majestic cruiser presence.",
    hp: 167,
    torque: 221,
    weight: 291,
    img: "triumph_rocket_three.png",
    id: "rocket-3-r"
  },
  tiger: {
    name: "Tiger 1200 Rally",
    desc: "Built for every adventure. A heavyweight adventure touring bike equipped with long-travel active suspension and extreme durability elements.",
    hp: 150,
    torque: 130,
    weight: 245,
    img: "triumph_tiger_twelve.png",
    id: "tiger-1200"
  },
  speed: {
    name: "Speed 400",
    desc: "Born in Hinckley, built for the ride. The Speed 400 brings Triumph's modern classic design heritage to a new generation, packing responsive single-cylinder torque.",
    hp: 40,
    torque: 37,
    weight: 176,
    img: "triumph_speed_400.png",
    id: "speed-400"
  },
  trident: {
    name: "Trident 660",
    desc: "Pure triple excitement. The Trident 660 introduces Triumph's triple engine performance to the midweight roadster segment with class-leading technology.",
    hp: 81,
    torque: 64,
    weight: 189,
    img: "triumph_trident_660.png",
    id: "trident-660"
  },
  bobber: {
    name: "Bonneville Bobber",
    desc: "Peerless custom style. Stripped back to its essentials with a floating aluminum seat pan, wire-spoke wheels, and a torque-rich 1200cc twin engine.",
    hp: 78,
    torque: 106,
    weight: 251,
    img: "triumph_bonneville_bobber.png",
    id: "bonneville-bobber"
  }
};

const swatches = {
  gold: {
    accent: "#c5a880",
    glow: "rgba(197, 168, 128, 0.25)"
  },
  platinum: {
    accent: "#a8b2c1",
    glow: "rgba(168, 178, 193, 0.2)"
  },
  titanium: {
    accent: "#5e636b",
    glow: "rgba(94, 99, 107, 0.15)"
  }
};

function initShowroomConfig() {
  const tabs = document.querySelectorAll('.selector-tab');
  const bikeImg = document.getElementById('display-bike-img');
  const swatchButtons = document.querySelectorAll('.swatch');
  
  const hpText = document.getElementById('spec-hp');
  const torqueText = document.getElementById('spec-torque');
  const weightText = document.getElementById('spec-weight');

  let activeBike = 'street';

  function animateCount(element, targetVal) {
    let current = 0;
    const duration = 800; // ms
    const startTime = performance.now();

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      
      // Ease out cubic
      const ease = 1 - Math.pow(1 - progress, 3);
      current = Math.floor(ease * targetVal);
      
      element.innerText = current;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.innerText = targetVal;
      }
    }
    requestAnimationFrame(update);
  }

  function updateShowroom(bikeKey) {
    const data = showroomBikes[bikeKey];
    if (!data) return;

    activeBike = bikeKey;

    // Fade image transition
    bikeImg.classList.add('changing');
    setTimeout(() => {
      bikeImg.src = data.img;
      bikeImg.classList.remove('changing');
    }, 300);

    // Update Text Content on Home Configurator
    const titleEl = document.getElementById('config-title');
    const descEl = document.getElementById('config-desc');
    if (titleEl) titleEl.innerText = data.name;
    if (descEl) descEl.innerText = data.desc;

    // Set targets for counters
    hpText.dataset.target = data.hp;
    torqueText.dataset.target = data.torque;
    weightText.dataset.target = data.weight;

    // Trigger counters
    animateCount(hpText, data.hp);
    animateCount(torqueText, data.torque);
    animateCount(weightText, data.weight);

    // Update dynamic specification page link
    const specsBtn = document.getElementById('config-specs-btn');
    if (specsBtn) {
      specsBtn.href = `bike-details.html?model=${data.id}`;
    }

    // Trigger Three.js morphing
    if (window.update3DChassis) {
      let category = 'roadster';
      if (bikeKey === 'tiger') category = 'adventure';
      else if (bikeKey === 'rocket' || bikeKey === 'bobber') category = 'cruiser';
      else if (bikeKey === 'speed') category = 'classics';
      window.update3DChassis(category);
    }
  }

  // Tabs selection
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const bikeKey = tab.dataset.bike;
      updateShowroom(bikeKey);
    });
  });

  // Swatch color selection
  swatchButtons.forEach(swatch => {
    swatch.addEventListener('click', () => {
      swatchButtons.forEach(s => s.classList.remove('active'));
      swatch.classList.add('active');

      const colorKey = swatch.dataset.color;
      const themeColors = swatches[colorKey];

      // Shift global design variables
      document.documentElement.style.setProperty('--theme-color', themeColors.accent);
      document.documentElement.style.setProperty('--theme-glow', themeColors.glow);
      document.documentElement.style.setProperty('--theme-accent', themeColors.accent);
      document.documentElement.style.setProperty('--theme-accent-glow', themeColors.glow);
    });
  });

  // Initial load runs
  updateShowroom('street');
}

// ==========================================
// 5. Scroll-triggered Reveals (Intersection Observer)
// ==========================================
function initScrollObserver() {
  const reveals = document.querySelectorAll('.reveal-hidden');

  const observerOptions = {
    root: null,
    threshold: 0.12, // Trigger when 12% is visible
    rootMargin: "0px 0px -50px 0px"
  };

  const observer = new IntersectionObserver((entries, self) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-visible');
        self.unobserve(entry.target); // Trigger once
      }
    });
  }, observerOptions);

  reveals.forEach(el => {
    observer.observe(el);
  });
}

// ==========================================
// 6. Navigation Active Scrolling State
// ==========================================
function initNavActiveState() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('header nav a');

  window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= sectionTop - 250) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').slice(1) === current) {
        link.classList.add('active');
      }
    });
  });
}

// ==========================================
// 7. Modal Overlay Controllers & API Submit
// ==========================================
function initModalHandlers() {
  const enquireModal = document.getElementById('enquiry-modal');
  const bookingModal = document.getElementById('booking-modal');

  const closeEnquiryBtn = document.getElementById('close-enquiry');
  const closeBookingBtn = document.getElementById('close-booking');

  const enquiryForm = document.getElementById('enquiry-form');
  const bookingForm = document.getElementById('booking-form');

  const enquirySuccessMsg = document.getElementById('enquiry-success-msg');
  const bookingSuccessMsg = document.getElementById('booking-success-msg');

  // Trigger bindings
  document.querySelectorAll('a[href="#enquiry"], .cta-item:nth-child(1), footer a:nth-child(10)').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(enquireModal);
    });
  });

  // Connect WhatsApp - open whatsapp link
  document.querySelector('.cta-item:nth-child(3)').addEventListener('click', (e) => {
    e.preventDefault();
    window.open('https://wa.me/919999999999', '_blank');
  });

  // Book now links
  document.querySelectorAll('.nav-cta, .cta-item:nth-child(2), #showroom .btn-luxury, footer a[href*="Book"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      // Auto select active configurator bike in the select dropdown
      const activeBikeTab = document.querySelector('.selector-tab.active');
      if (activeBikeTab) {
        const bikeKey = activeBikeTab.dataset.bike;
        const selectEl = document.getElementById('book-bike');
        if (bikeKey === 'street') selectEl.value = 'Street Triple 765';
        if (bikeKey === 'rocket') selectEl.value = 'Rocket 3 R';
        if (bikeKey === 'tiger') selectEl.value = 'Tiger 1200 Rally';
      }
      openModal(bookingModal);
    });
  });

  function openModal(modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modal, form, successMsg) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    
    // Reset form states after close animation completes
    setTimeout(() => {
      if (form) {
        form.reset();
        form.classList.remove('hidden');
      }
      if (successMsg) {
        successMsg.classList.remove('active');
      }
    }, 500);
  }

  // Close handlers
  closeEnquiryBtn.addEventListener('click', () => closeModal(enquireModal, enquiryForm, enquirySuccessMsg));
  closeBookingBtn.addEventListener('click', () => closeModal(bookingModal, bookingForm, bookingSuccessMsg));

  window.addEventListener('click', (e) => {
    if (e.target === enquireModal) closeModal(enquireModal, enquiryForm, enquirySuccessMsg);
    if (e.target === bookingModal) closeModal(bookingModal, bookingForm, bookingSuccessMsg);
  });

  // Form Submissions via Async Fetch APIs
  enquiryForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const payload = {
      name: document.getElementById('enq-name').value,
      email: document.getElementById('enq-email').value,
      phone: document.getElementById('enq-phone').value,
      bike: document.getElementById('enq-bike').value
    };

    try {
      const response = await fetch('/api/enquire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      const result = await response.json();
      if (result.success) {
        enquiryForm.classList.add('hidden');
        enquirySuccessMsg.classList.add('active');
        
        // Auto close after 3 seconds
        setTimeout(() => {
          closeModal(enquireModal, enquiryForm, enquirySuccessMsg);
        }, 3000);
      } else {
        alert(result.message || 'Error sending request.');
      }
    } catch (err) {
      console.error(err);
      alert('Failed to connect to the backend server.');
    }
  });

  bookingForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const payload = {
      name: document.getElementById('book-name').value,
      email: document.getElementById('book-email').value,
      phone: document.getElementById('book-phone').value,
      bike: document.getElementById('book-bike').value,
      date: document.getElementById('book-date').value,
      location: document.getElementById('book-location').value
    };

    try {
      const response = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await response.json();
      if (result.success) {
        bookingForm.classList.add('hidden');
        bookingSuccessMsg.classList.add('active');

        // Auto close after 3 seconds
        setTimeout(() => {
          closeModal(bookingModal, bookingForm, bookingSuccessMsg);
        }, 3000);
      } else {
        alert(result.message || 'Error processing booking.');
      }
    } catch (err) {
      console.error(err);
      alert('Failed to connect to the backend server.');
    }
  });
}

// ==========================================
// 8. Three.js Interactive 3D Wireframe Showcase
// ==========================================
function initThree3DShowcase() {
  const container = document.getElementById('three-canvas-container');
  if (!container) return;

  const width = container.clientWidth;
  const height = container.clientHeight;

  // Scene & Camera
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
  camera.position.set(0, 5, 20);

  // Renderer
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  // Ambient lighting
  const ambient = new THREE.AmbientLight(0xffffff, 0.8);
  scene.add(ambient);

  // Group for motorcycle rotation
  const bikeGroup = new THREE.Group();
  scene.add(bikeGroup);

  // 1. Draw wheels (Torus wireframe)
  const wheelGeom = new THREE.TorusGeometry(1.8, 0.35, 8, 24);
  const goldWireMaterial = new THREE.MeshBasicMaterial({
    color: 0xc5a880,
    wireframe: true,
    transparent: true,
    opacity: 0.85
  });

  const frontWheel = new THREE.Mesh(wheelGeom, goldWireMaterial);
  frontWheel.position.set(4.5, 0, 0);
  bikeGroup.add(frontWheel);

  const rearWheel = new THREE.Mesh(wheelGeom, goldWireMaterial);
  rearWheel.position.set(-4.5, 0, 0);
  bikeGroup.add(rearWheel);

  // Morph configurations mapping categories to layout coordinates
  const configs = {
    adventure: {
      wheelbase: 10.0,
      forkHeight: 4.4,
      handlebarHeight: 1.1,
      handlebarWidth: 1.4,
      seatHeight: 2.8,
      groundClearance: 1.2,
      engineScaleX: 2.0,
      engineScaleY: 2.0,
      engineScaleZ: 1.5,
      tankHeight: 3.6,
      tankWidth: 1.2
    },
    roadster: {
      wheelbase: 8.5,
      forkHeight: 3.0,
      handlebarHeight: 0.4,
      handlebarWidth: 0.8,
      seatHeight: 1.9,
      groundClearance: 0.5,
      engineScaleX: 2.2,
      engineScaleY: 1.7,
      engineScaleZ: 1.3,
      tankHeight: 2.9,
      tankWidth: 1.0
    },
    cruiser: {
      wheelbase: 11.5,
      forkHeight: 3.2,
      handlebarHeight: 0.7,
      handlebarWidth: 1.6,
      seatHeight: 1.1,
      groundClearance: 0.3,
      engineScaleX: 2.9,
      engineScaleY: 1.9,
      engineScaleZ: 1.7,
      tankHeight: 2.4,
      tankWidth: 1.5
    },
    classics: {
      wheelbase: 9.0,
      forkHeight: 3.3,
      handlebarHeight: 0.7,
      handlebarWidth: 1.0,
      seatHeight: 2.1,
      groundClearance: 0.7,
      engineScaleX: 1.8,
      engineScaleY: 1.7,
      engineScaleZ: 1.1,
      tankHeight: 3.0,
      tankWidth: 1.1
    }
  };

  // Active / current state variables
  let currentParams = {
    wheelbase: 8.5,
    forkHeight: 3.0,
    handlebarHeight: 0.4,
    handlebarWidth: 0.8,
    seatHeight: 1.9,
    groundClearance: 0.5,
    engineScaleX: 2.2,
    engineScaleY: 1.7,
    engineScaleZ: 1.3,
    tankHeight: 2.9,
    tankWidth: 1.0
  };

  let targetParams = { ...currentParams };

  // Expose global triggers
  window.update3DChassis = function(category) {
    if (configs[category]) {
      targetParams = { ...configs[category] };
    }
  };

  // 2. Initial Frame Lines (Placeholder, will update in animateScene loop)
  const frameGeom = new THREE.BufferGeometry();
  const frameMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5 });
  const frameLines = new THREE.LineSegments(frameGeom, frameMat);
  bikeGroup.add(frameLines);

  // 3. Draw engine block (Box wireframe)
  const engineGeom = new THREE.BoxGeometry(1, 1, 1); // scalable unit box
  const whiteWireMaterial = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    wireframe: true,
    transparent: true,
    opacity: 0.45
  });
  const engine = new THREE.Mesh(engineGeom, whiteWireMaterial);
  engine.position.set(1.1, 0.85, 0);
  bikeGroup.add(engine);

  // Interaction variables
  let isDragging = false;
  let previousMousePosition = { x: 0, y: 0 };

  const onMouseDown = (e) => {
    isDragging = true;
    previousMousePosition = { x: e.clientX, y: e.clientY };
  };

  const onMouseMove = (e) => {
    if (!isDragging) return;
    const deltaX = e.clientX - previousMousePosition.x;
    const deltaY = e.clientY - previousMousePosition.y;

    bikeGroup.rotation.y += deltaX * 0.01;
    bikeGroup.rotation.x += deltaY * 0.01;

    previousMousePosition = { x: e.clientX, y: e.clientY };
  };

  const onMouseUp = () => {
    isDragging = false;
  };

  // Touch triggers
  const onTouchStart = (e) => {
    if (e.touches.length === 1) {
      isDragging = true;
      previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
  };

  const onTouchMove = (e) => {
    if (!isDragging || e.touches.length !== 1) return;
    const deltaX = e.touches[0].clientX - previousMousePosition.x;
    const deltaY = e.touches[0].clientY - previousMousePosition.y;

    bikeGroup.rotation.y += deltaX * 0.01;
    bikeGroup.rotation.x += deltaY * 0.01;

    previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  container.addEventListener('mousedown', onMouseDown);
  container.addEventListener('mousemove', onMouseMove);
  window.addEventListener('mouseup', onMouseUp);

  container.addEventListener('touchstart', onTouchStart);
  container.addEventListener('touchmove', onTouchMove);
  window.addEventListener('touchend', onMouseUp);

  // Resize handler
  window.addEventListener('resize', () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  // Render loop
  function animateScene() {
    requestAnimationFrame(animateScene);

    // Smoothly interpolate parameters towards target (lerp)
    let needsUpdate = false;
    for (let key in currentParams) {
      const diff = targetParams[key] - currentParams[key];
      if (Math.abs(diff) > 0.001) {
        currentParams[key] += diff * 0.08;
        needsUpdate = true;
      } else {
        currentParams[key] = targetParams[key];
      }
    }

    // Dynamic reconstruction of nodes & frame lines
    const wb = currentParams.wheelbase;
    const gc = currentParams.groundClearance;
    const fh = currentParams.forkHeight;
    const hh = currentParams.handlebarHeight;
    const hw = currentParams.handlebarWidth;
    const sh = currentParams.seatHeight;
    const th = currentParams.tankHeight;
    const tw = currentParams.tankWidth;

    // Update wheels and engine transforms
    frontWheel.position.set(wb / 2, gc, 0);
    rearWheel.position.set(-wb / 2, gc, 0);
    engine.scale.set(currentParams.engineScaleX, currentParams.engineScaleY, currentParams.engineScaleZ);
    engine.position.set(wb / 8, gc + currentParams.engineScaleY / 2, 0);

    // Compute key points
    const pFrontWheel = new THREE.Vector3(wb / 2, gc, 0);
    const pForkTop = new THREE.Vector3(wb / 2.5, gc + fh, 0);
    const pHandlebarL = new THREE.Vector3(wb / 2.5, gc + fh + hh, hw);
    const pHandlebarR = new THREE.Vector3(wb / 2.5, gc + fh + hh, -hw);
    const pEngine = new THREE.Vector3(wb / 8, gc + currentParams.engineScaleY / 2, 0);
    const pSwingarmPivot = new THREE.Vector3(-wb / 4, gc + 0.4, 0);
    const pRearWheel = new THREE.Vector3(-wb / 2, gc, 0);
    const pSeatMid = new THREE.Vector3(-wb / 6, gc + sh, 0);
    const pSubframeEnd = new THREE.Vector3(-wb / 2.2, gc + sh - 0.25, 0);
    const pTankCenter = new THREE.Vector3(wb / 5, gc + th, 0);
    const pTankLeft = new THREE.Vector3(wb / 5 - 0.8, gc + th - 0.4, tw);
    const pTankRight = new THREE.Vector3(wb / 5 - 0.8, gc + th - 0.4, -tw);

    // Map segments
    const newPoints = [
      // Fork
      pFrontWheel, pForkTop,
      pForkTop, pHandlebarL,
      pForkTop, pHandlebarR,
      
      // Frame headtube to engine
      pForkTop, pEngine,
      
      // Frame main rail
      pForkTop, pSwingarmPivot,
      
      // Swingarm
      pSwingarmPivot, pRearWheel,
      
      // Tank lines
      pForkTop, pTankCenter,
      pTankCenter, pTankLeft,
      pTankCenter, pTankRight,
      pTankLeft, pSeatMid,
      pTankRight, pSeatMid,

      // Subframe
      pSeatMid, pSubframeEnd,
      pSwingarmPivot, pSubframeEnd,
      pSwingarmPivot, pSeatMid
    ];

    frameLines.geometry.setFromPoints(newPoints);
    frameLines.geometry.attributes.position.needsUpdate = true;

    // Auto rotate if not dragging
    if (!isDragging) {
      bikeGroup.rotation.y += 0.005;
    }

    renderer.render(scene, camera);
  }

  animateScene();
  // Set default initial morph states
  window.update3DChassis('roadster');
}

// ==========================================
// 9. Dealership Network Selector
// ==========================================
function initDealershipLocator() {
  const select = document.getElementById('dealer-city-select');
  if (!select) return;

  const data = {
    guntur: { name: "Triumph Guntur", address: "Guntur Bypass Road, Inner Ring Road Crossing, Guntur, Andhra Pradesh 522002", phone: "+91 863 2211 4455" },
    vijayawada: { name: "Triumph Vijayawada", address: "M.G. Road, Benz Circle Area, Vijayawada, Andhra Pradesh 520010", phone: "+91 866 2445 6677" },
    visakhapatnam: { name: "Triumph Visakhapatnam", address: "VIP Road, Siripuram Towers, Visakhapatnam, Andhra Pradesh 530003", phone: "+91 891 2778 8899" },
    chandigarh: { name: "Triumph Chandigarh", address: "Plot No. 181, Industrial Area Phase 1, Chandigarh 160002", phone: "+91 172 4455 667" },
    "new delhi": { name: "Triumph New Delhi", address: "Select Citywalk Mall Road, Saket District Centre, New Delhi 110017", phone: "+91 11 4455 6677" },
    noida: { name: "Triumph Noida", address: "H-220, Sector 63, Noida, Uttar Pradesh 201301", phone: "+91 120 4455 667" },
    ghaziabad: { name: "Triumph Ghaziabad", address: "Loni Road Industrial Area, Mohannagar, Ghaziabad, Uttar Pradesh 201007", phone: "+91 120 2233 445" },
    gurugram: { name: "Triumph Gurugram", address: "Golf Course Road, Sector 54 Metro Crossing, Gurugram, Haryana 122003", phone: "+91 124 4455 667" },
    faridabad: { name: "Triumph Faridabad", address: "Mathura Road, Near Bata Chowk Metro Station, Faridabad, Haryana 121003", phone: "+91 129 4455 667" },
    porvorim: { name: "Triumph Goa", address: "NH 66, Porvorim Hill, Porvorim, Goa 403521", phone: "+91 832 2445 667" },
    ahmedabad: { name: "Triumph Ahmedabad", address: "S.G. Highway, Bodakdev Square, Ahmedabad, Gujarat 380054", phone: "+91 79 4455 6677" },
    surat: { name: "Triumph Surat", address: "Dumas Road, Opposite Valentine Cinema, Piplod, Surat, Gujarat 395007", phone: "+91 261 4455 667" },
    jammu: { name: "Triumph Jammu", address: "National Highway 44, Channi Himmat, Jammu, Jammu & Kashmir 180015", phone: "+91 191 2445 667" },
    dhanbad: { name: "Triumph Dhanbad", address: "Katras Road, Bank More, Dhanbad, Jharkhand 826001", phone: "+91 326 2445 667" },
    bengaluru: { name: "Triumph Bengaluru", address: "Lavelle Road, Near Richmond Circle, Bengaluru, Karnataka 560001", phone: "+91 80 2233 4455" },
    kochi: { name: "Triumph Kochi", address: "NH Bypass, Geethanjali Junction, Vyttila, Kochi, Kerala 682019", phone: "+91 484 4455 667" },
    indore: { name: "Triumph Indore", address: "A.B. Road, Scheme 54, Vijay Nagar, Indore, Madhya Pradesh 452010", phone: "+91 731 4455 667" },
    mumbai: { name: "Triumph Mumbai", address: "Hubtown Viva, Western Express Highway, Andheri East, Mumbai, Maharashtra 400069", phone: "+91 22 6699 8888" },
    pune: { name: "Triumph Pune", address: "Senapati Bapat Road, Near ICC Trade Tower, Pune, Maharashtra 411016", phone: "+91 20 4455 6677" },
    nagpur: { name: "Triumph Nagpur", address: "Central Avenue, Wardhaman Nagar Plaza, Nagpur, Maharashtra 440008", phone: "+91 712 4455 667" },
    nashik: { name: "Triumph Nashik", address: "Mumbai Naka Flyover Crossing, Nashik, Maharashtra 422001", phone: "+91 253 4455 667" },
    bhubaneswar: { name: "Triumph Bhubaneswar", address: "Cuttack-Puri Road, Laxmisagar Crossing, Bhubaneswar, Odisha 751006", phone: "+91 674 2445 667" },
    ludhiana: { name: "Triumph Ludhiana", address: "Ferozepur Road, Ludhiana, Punjab 141012", phone: "+91 161 4455 667" },
    amritsar: { name: "Triumph Amritsar", address: "G.T. Road, Near Golden Gate Plaza, Amritsar, Punjab 143001", phone: "+91 183 2445 667" },
    jaipur: { name: "Triumph Jaipur", address: "Tonk Road, Durgapura Crossing, Jaipur, Rajasthan 302018", phone: "+91 141 4455 667" },
    jodhpur: { name: "Triumph Jodhpur", address: "Pal Road, Jodhpur, Rajasthan 342008", phone: "+91 291 2445 667" },
    udaipur: { name: "Triumph Udaipur", address: "Udaipur-Ahmedabad Bypass Highway, Udaipur, Rajasthan 313001", phone: "+91 294 2445 667" },
    chennai: { name: "Triumph Chennai", address: "Khader Nawaz Khan Road, Nungambakkam, Chennai, Tamil Nadu 600006", phone: "+91 44 4455 6677" },
    coimbatore: { name: "Triumph Coimbatore", address: "Avinashi Road, Peelamedu, Coimbatore, Tamil Nadu 641018", phone: "+91 422 4455 667" },
    madurai: { name: "Triumph Madurai", address: "Bye Pass Road, Madurai, Tamil Nadu 625016", phone: "+91 452 2445 667" },
    hyderabad: { name: "Triumph Hyderabad", address: "Jubilee Hills Road No. 36, Near Peddamma Temple, Hyderabad, Telangana 500033", phone: "+91 40 4455 6677" },
    lucknow: { name: "Triumph Lucknow", address: "Hazratganj Roadway Plaza, Lucknow, Uttar Pradesh 226001", phone: "+91 522 4455 667" },
    kanpur: { name: "Triumph Kanpur", address: "G.T. Road, Rawatpur, Kanpur, Uttar Pradesh 208002", phone: "+91 512 2445 667" },
    varanasi: { name: "Triumph Varanasi", address: "Airport Road, Babatpur, Varanasi, Uttar Pradesh 221006", phone: "+91 542 2445 667" },
    kolkata: { name: "Triumph Kolkata", address: "E.M. Bypass Road, Salt Lake Sector 5, Kolkata, West Bengal 700091", phone: "+91 33 4455 6677" },
    siliguri: { name: "Triumph Siliguri", address: "Sevoke Road, siliguri Plaza, Siliguri, West Bengal 734001", phone: "+91 353 2445 667" }
  };

  select.addEventListener('change', (e) => {
    const key = e.target.value;
    const dealer = data[key];
    if (dealer) {
      document.getElementById('dealer-name').textContent = dealer.name;
      document.getElementById('dealer-address').textContent = dealer.address;
      document.getElementById('dealer-phone').textContent = dealer.phone;
    }
  });

  // Set default showroom state to Mumbai
  const defaultDealer = data['mumbai'];
  if (defaultDealer) {
    document.getElementById('dealer-name').textContent = defaultDealer.name;
    document.getElementById('dealer-address').textContent = defaultDealer.address;
    document.getElementById('dealer-phone').textContent = defaultDealer.phone;
  }
}

// ==========================================
// 10. Register PWA Service Worker
// ==========================================
function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js')
        .then(reg => console.log('Triumph Service Worker Registered!'))
        .catch(err => console.error('Service Worker registration failed:', err));
    });
  }
}

