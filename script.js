/* ==========================================================================
   Mafaz Web Dev Portfolio JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Sticky Header
  const header = document.getElementById('header');
  const checkScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('header-scrolled');
    } else {
      header.classList.remove('header-scrolled');
    }
  };
  
  window.addEventListener('scroll', checkScroll);
  checkScroll(); // Initial check on load

  // 2. Mobile Menu Navigation
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking any nav link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // 3. Pricing Plan Selector to Form Linkage
  const selectBasic = document.getElementById('btn-select-basic');
  const selectOrders = document.getElementById('btn-select-orders');
  const selectMaintenance = document.getElementById('btn-select-maintenance');
  const formPlanSelect = document.getElementById('contact-plan');

  const bindPlanSelection = (button, planValue) => {
    if (button && formPlanSelect) {
      button.addEventListener('click', (e) => {
        // Change selection dropdown
        formPlanSelect.value = planValue;
      });
    }
  };

  bindPlanSelection(selectBasic, 'basic');
  bindPlanSelection(selectOrders, 'orders');
  bindPlanSelection(selectMaintenance, 'maintenance');

  // 4. Contact Form Submission Interactive Simulation
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('contact-submit-btn');
  const successToast = document.getElementById('toast-success');
  const toastCloseBtn = document.getElementById('toast-close-btn');

  if (contactForm && submitBtn && successToast) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Show loader state
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Sending Message...';
      submitBtn.disabled = true;

      // Simulate network request delay (1.2 seconds)
      setTimeout(() => {
        // Show success notification toast
        successToast.classList.add('show');
        
        // Reset submit button state
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Reset contact form
        contactForm.reset();

        // Auto close toast after 6 seconds
        setTimeout(() => {
          successToast.classList.remove('show');
        }, 6000);

      }, 1200);
    });

    // Manual close toast button trigger
    if (toastCloseBtn) {
      toastCloseBtn.addEventListener('click', () => {
        successToast.classList.remove('show');
      });
    }
  }

  // 5. Dynamic Scroll Animation Reveal Effects
  const animateOnScroll = () => {
    // Select elements to reveal
    const revealTargets = [
      ...document.querySelectorAll('.service-card'),
      ...document.querySelectorAll('.why-card'),
      document.querySelector('.about-visual'),
      document.querySelector('.about-content'),
      document.querySelector('.project-showcase'),
      document.querySelector('.contact-text-side'),
      document.querySelector('.contact-form-side')
    ].filter(el => el !== null); // Filter out any missing elements

    // Add .reveal class dynamically to avoid static HTML cluttering
    revealTargets.forEach(target => {
      target.classList.add('reveal');
    });

    const observerOptions = {
      root: null,
      threshold: 0.12, // Trigger when 12% of element is in viewport
      rootMargin: '0px 0px -40px 0px' // Slightly offset bottom threshold
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target); // Stop observing after animation triggers
        }
      });
    }, observerOptions);

    revealTargets.forEach(target => {
      scrollObserver.observe(target);
    });
  };

  // Run scroll reveal setup
  animateOnScroll();

  // 6. Hero Carousel Setup
  const setupHeroCarousel = () => {
    const titleEl = document.getElementById('hero-title');
    const subtitleEl = document.getElementById('hero-subtitle');
    const visualEl = document.getElementById('hero-visual');
    const dotsContainer = document.getElementById('carousel-dots');

    if (!titleEl || !subtitleEl || !visualEl) return;

    const slides = [
      {
        title: "Get More Customers with a Modern Website",
        subtitle: "I create fast, beautiful, and mobile-friendly websites for local shops and restaurants. Let your customers browse your products or menu and order online.",
        image: "assets/hero_mockup.png"
      },
      {
        title: "Grow Your Water Delivery Business Online",
        subtitle: "Showcase your RO water purification plans, water cans delivery, and allow customers to book subscriptions easily on a fast, mobile-ready website.",
        image: "assets/ro_water_mockup.png"
      },
      {
        title: "Bring Your Local Shop to Online Customers",
        subtitle: "Whether it's a grocery store, boutique, or pharmacy, get a modern catalog website so people in your neighborhood can shop your products online.",
        image: "assets/local_shops_mockup.png"
      },
      {
        title: "Showcase Your Tiles Catalog Electronically",
        subtitle: "Present your marble, ceramic, and vitrified tiles design collections in a stunning online showroom gallery that impresses builders and homeowners.",
        image: "assets/tiles_business_mockup.png"
      },
      {
        title: "Display Your Furniture Showroom Online",
        subtitle: "Display your premium sofas, dining tables, and beds. Let customers browse your custom furniture models and contact you directly via WhatsApp.",
        image: "assets/furniture_store_mockup.png"
      }
    ];

    // Preload carousel images in background to avoid blank loads
    slides.forEach(slide => {
      const img = new Image();
      img.src = slide.image;
    });

    let currentSlide = 0;
    let slideInterval;

    const updateDots = (index) => {
      if (!dotsContainer) return;
      const dots = dotsContainer.querySelectorAll('.dot');
      dots.forEach((dot, idx) => {
        if (idx === index) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    };

    const changeSlide = (index) => {
      currentSlide = index;

      // Add fade out
      titleEl.classList.add('fade-out');
      subtitleEl.classList.add('fade-out');
      visualEl.classList.add('fade-out');

      // Wait for fade out animation (350ms matching transition in styles.css)
      setTimeout(() => {
        // Update content
        titleEl.textContent = slides[currentSlide].title;
        subtitleEl.textContent = slides[currentSlide].subtitle;
        visualEl.src = slides[currentSlide].image;
        visualEl.alt = `${slides[currentSlide].title} mockup on laptop and smartphone screen`;

        // Fade in
        titleEl.classList.remove('fade-out');
        subtitleEl.classList.remove('fade-out');
        visualEl.classList.remove('fade-out');

        updateDots(currentSlide);
      }, 350);
    };

    const nextSlide = () => {
      const nextIndex = (currentSlide + 1) % slides.length;
      changeSlide(nextIndex);
    };

    const startTimer = () => {
      slideInterval = setInterval(nextSlide, 4000); // Auto slide every 4 seconds
    };

    const resetTimer = () => {
      clearInterval(slideInterval);
      startTimer();
    };

    // Bind dots click events
    if (dotsContainer) {
      dotsContainer.addEventListener('click', (e) => {
        const targetDot = e.target.closest('.dot');
        if (targetDot) {
          const index = parseInt(targetDot.getAttribute('data-slide'), 10);
          if (!isNaN(index) && index !== currentSlide) {
            changeSlide(index);
            resetTimer();
          }
        }
      });
    }

    // Start auto slide
    startTimer();
  };

  setupHeroCarousel();

  // 7. Cinematic 3D Intro Overlay
  const runCinematicIntro = () => {
    const overlay = document.getElementById('intro-overlay');
    if (!overlay) return;

    // Prevent body scrolling
    document.body.classList.add('intro-active');

    // Web Audio API Whoosh Synthesis
    const playWhooshSound = () => {
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        const audioCtx = new AudioContext();
        
        // Generate white noise buffer
        const bufferSize = audioCtx.sampleRate * 2.5; // 2.5s duration
        const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }

        const noiseNode = audioCtx.createBufferSource();
        noiseNode.buffer = buffer;

        // Bandpass/Lowpass filter sweep to create whoosh tone
        const filterNode = audioCtx.createBiquadFilter();
        filterNode.type = 'lowpass';
        filterNode.Q.value = 6;
        
        filterNode.frequency.setValueAtTime(60, audioCtx.currentTime);
        filterNode.frequency.exponentialRampToValueAtTime(1000, audioCtx.currentTime + 1.2);
        filterNode.frequency.exponentialRampToValueAtTime(30, audioCtx.currentTime + 2.5);

        // Volume gain node for smooth fade in/out
        const gainNode = audioCtx.createGain();
        gainNode.gain.setValueAtTime(0.001, audioCtx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.12, audioCtx.currentTime + 1.0); // peek whoosh
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 2.5);

        // Low bass rumble oscillator
        const rumbleOsc = audioCtx.createOscillator();
        const rumbleGain = audioCtx.createGain();
        rumbleOsc.type = 'sine';
        rumbleOsc.frequency.setValueAtTime(40, audioCtx.currentTime);
        rumbleOsc.frequency.exponentialRampToValueAtTime(70, audioCtx.currentTime + 1.2);
        rumbleOsc.frequency.exponentialRampToValueAtTime(25, audioCtx.currentTime + 2.5);

        rumbleGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
        rumbleGain.gain.linearRampToValueAtTime(0.18, audioCtx.currentTime + 1.0);
        rumbleGain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 2.5);

        // Connections
        noiseNode.connect(filterNode);
        filterNode.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        rumbleOsc.connect(rumbleGain);
        rumbleGain.connect(audioCtx.destination);

        // Play sound nodes
        noiseNode.start();
        rumbleOsc.start();
        
        noiseNode.stop(audioCtx.currentTime + 2.5);
        rumbleOsc.stop(audioCtx.currentTime + 2.5);
      } catch (err) {
        console.log('Cinematic audio blocked by browser autoplay settings.', err);
      }
    };

    // Canvas 3D Starfield Simulation
    const canvas = document.createElement('canvas');
    const starContainer = document.getElementById('intro-stars');
    let destroyCanvas = () => {};

    if (starContainer) {
      canvas.style.position = 'absolute';
      canvas.style.top = '0';
      canvas.style.left = '0';
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      canvas.style.zIndex = '1';
      canvas.style.pointerEvents = 'none';
      starContainer.appendChild(canvas);

      const ctx = canvas.getContext('2d');
      let width = canvas.width = window.innerWidth;
      let height = canvas.height = window.innerHeight;

      const handleResize = () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      };
      window.addEventListener('resize', handleResize);

      const numStars = 150;
      const stars = [];
      const maxDepth = 1000;
      const speed = 15;

      for (let i = 0; i < numStars; i++) {
        stars.push({
          x: (Math.random() - 0.5) * width * 1.8,
          y: (Math.random() - 0.5) * height * 1.8,
          z: Math.random() * maxDepth,
          size: Math.random() * 2 + 0.6,
          color: i % 4 === 0 ? 'rgba(34, 197, 94, ' : 'rgba(255, 255, 255, ' // Green and white particles mix
        });
      }

      let frameId;
      const drawFrame = () => {
        ctx.fillStyle = '#0b0f19';
        ctx.fillRect(0, 0, width, height);

        // Ambient center lighting glow
        const glow = ctx.createRadialGradient(width/2, height/2, 20, width/2, height/2, width * 0.6);
        glow.addColorStop(0, 'rgba(15, 23, 42, 0.45)');
        glow.addColorStop(1, 'rgba(11, 15, 25, 0.96)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);

        const fov = 350;

        for (let i = 0; i < numStars; i++) {
          const star = stars[i];
          star.z -= speed;

          if (star.z <= 0) {
            star.z = maxDepth;
            star.x = (Math.random() - 0.5) * width * 1.8;
            star.y = (Math.random() - 0.5) * height * 1.8;
          }

          const k = fov / star.z;
          const px = star.x * k + width / 2;
          const py = star.y * k + height / 2;

          if (px >= 0 && px <= width && py >= 0 && py <= height) {
            const size = star.size * k * 0.7;
            const alpha = Math.min(1, (maxDepth - star.z) / 450); // Fade in as they draw closer
            ctx.fillStyle = `${star.color}${alpha})`;
            ctx.beginPath();
            ctx.arc(px, py, size, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        frameId = requestAnimationFrame(drawFrame);
      };

      drawFrame();

      destroyCanvas = () => {
        cancelAnimationFrame(frameId);
        window.removeEventListener('resize', handleResize);
      };
    }

    // Play cinematic sound context
    playWhooshSound();

    // Trigger overlay fadeout transition after 2.6 seconds (end of css animation)
    setTimeout(() => {
      overlay.classList.add('intro-fade-out');
      document.body.classList.remove('intro-active');

      // Stop canvas animation and clear elements after transition ends (800ms)
      setTimeout(() => {
        destroyCanvas();
        overlay.remove();
      }, 800);
    }, 2600);
  };

  runCinematicIntro();
});
