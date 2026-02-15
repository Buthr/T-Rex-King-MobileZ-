// ===========================
// SIDEBAR FUNCTIONALITY
// ===========================

const hamburgerBtn = document.getElementById('hamburgerBtn');
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const rulesNav = document.getElementById('rulesNav');
const rulesSubmenu = document.getElementById('rulesSubmenu');
const campaignsNav = document.getElementById('campaignsNav');

// Toggle sidebar on mobile
function toggleSidebar() {
  sidebar.classList.toggle('open');
  sidebarOverlay.classList.toggle('active');
  document.body.style.overflow = sidebar.classList.contains('open') ? 'hidden' : '';
}

function closeSidebar() {
  sidebar.classList.remove('open');
  sidebarOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

hamburgerBtn.addEventListener('click', toggleSidebar);
sidebarOverlay.addEventListener('click', closeSidebar);

// Toggle submenu
rulesNav.addEventListener('click', (e) => {
  e.preventDefault();
  rulesNav.classList.toggle('open');
  rulesSubmenu.classList.toggle('open');
});

campaignsNav.addEventListener('click', (e) => {
  e.preventDefault();
  campaignsNav.classList.toggle('open');
});

// ===========================
// PAGE NAVIGATION
// ===========================

const navItems = document.querySelectorAll('[data-page]');
const pages = document.querySelectorAll('.page');

navItems.forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    
    const pageId = item.getAttribute('data-page');
    
    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(nav => {
      nav.classList.remove('active');
    });
    item.classList.add('active');
    
    // Show selected page
    pages.forEach(page => {
      page.classList.remove('active');
    });
    document.getElementById(`page-${pageId}`).classList.add('active');
    
    // Close sidebar on mobile after navigation
    if (window.innerWidth <= 768) {
      closeSidebar();
    }
  });
});

// ===========================
// MODAL FUNCTIONALITY
// ===========================

const createAudienceBtn = document.getElementById('createAudienceBtn');
const createAudienceModal = document.getElementById('createAudienceModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const cancelModalBtn = document.getElementById('cancelModalBtn');

function openModal() {
  createAudienceModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  createAudienceModal.classList.remove('active');
  document.body.style.overflow = '';
}

createAudienceBtn.addEventListener('click', openModal);
closeModalBtn.addEventListener('click', closeModal);
cancelModalBtn.addEventListener('click', closeModal);

// Close modal when clicking outside
createAudienceModal.addEventListener('click', (e) => {
  if (e.target === createAudienceModal) {
    closeModal();
  }
});

// Close modal with ESC key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && createAudienceModal.classList.contains('active')) {
    closeModal();
  }
});

// ===========================
// TABS FUNCTIONALITY
// ===========================

const tabs = document.querySelectorAll('.tab');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    // Remove active class from all tabs
    tabs.forEach(t => t.classList.remove('active'));
    
    // Add active class to clicked tab
    tab.classList.add('active');
    
    // Here you would typically show/hide content based on the tab
    // For this demo, we're just changing the active state
  });
});

// ===========================
// FILTER BUTTONS
// ===========================

const filterBtns = document.querySelectorAll('.filter-btn');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Remove active class from all filter buttons
    filterBtns.forEach(b => b.classList.remove('active'));
    
    // Add active class to clicked button
    btn.classList.add('active');
    
    // Here you would typically filter data based on the selection
    console.log('Filter selected:', btn.textContent);
  });
});

// ===========================
// TOGGLE BUTTONS
// ===========================

const toggleBtns = document.querySelectorAll('.toggle-btn');

toggleBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Remove active class from siblings
    const siblings = btn.parentElement.querySelectorAll('.toggle-btn');
    siblings.forEach(sibling => sibling.classList.remove('active'));
    
    // Add active class to clicked button
    btn.classList.add('active');
  });
});

// ===========================
// PILLS (Segmentation Builder)
// ===========================

const pills = document.querySelectorAll('.pill');

pills.forEach(pill => {
  pill.addEventListener('click', () => {
    // Toggle active class
    pill.classList.toggle('active');
    
    // Here you would typically handle the selection logic
    const activePills = document.querySelectorAll('.pill.active');
    console.log('Selected segments:', Array.from(activePills).map(p => p.textContent));
  });
});

// ===========================
// FORM VALIDATION (Basic)
// ===========================

const audienceNameInput = document.getElementById('audienceName');
const saveAudienceBtn = document.querySelector('.modal-footer .btn-primary');

if (saveAudienceBtn) {
  saveAudienceBtn.addEventListener('click', (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!audienceNameInput.value.trim()) {
      alert('Please enter an audience name');
      audienceNameInput.focus();
      return;
    }
    
    // Get active pills
    const activePills = document.querySelectorAll('.pill.active');
    if (activePills.length === 0) {
      alert('Please select at least one segment');
      return;
    }
    
    // Success - here you would typically send data to backend
    console.log('Saving audience:', {
      name: audienceNameInput.value,
      type: document.querySelector('.toggle-btn.active').textContent,
      segments: Array.from(activePills).map(p => p.textContent)
    });
    
    alert('Audience saved successfully!');
    closeModal();
    
    // Reset form
    audienceNameInput.value = '';
    activePills.forEach(pill => pill.classList.remove('active'));
  });
}

// ===========================
// RESPONSIVE UTILITIES
// ===========================

// Handle window resize
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    // Close sidebar when resizing to desktop
    if (window.innerWidth > 768) {
      closeSidebar();
    }
  }, 250);
});

// ===========================
// SMOOTH SCROLLING
// ===========================

// Smooth scroll for any anchor links (if added in the future)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ===========================
// ACCESSIBILITY
// ===========================

// Trap focus in modal when open
createAudienceModal.addEventListener('keydown', (e) => {
  if (!createAudienceModal.classList.contains('active')) return;
  
  if (e.key === 'Tab') {
    const focusableElements = createAudienceModal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    if (e.shiftKey) {
      if (document.activeElement === firstElement) {
        lastElement.focus();
        e.preventDefault();
      }
    } else {
      if (document.activeElement === lastElement) {
        firstElement.focus();
        e.preventDefault();
      }
    }
  }
});

// ===========================
// ANIMATIONS
// ===========================

// Add fade-in animation to metric cards
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, index * 100);
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Apply animation to metric cards
document.querySelectorAll('.metric-card').forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(20px)';
  card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(card);
});

// ===========================
// CONSOLE MESSAGE
// ===========================

console.log('%cCEP - Customer Engagement Platform', 'color: #E31E52; font-size: 20px; font-weight: bold;');
console.log('%cDeveloped with ❤️', 'color: #6B7280; font-size: 12px;');
console.log('Version: 1.0.0');

// ===========================
// DEMO DATA (Optional)
// ===========================

// You can add demo data loading here
// For example, simulating an API call to load metrics
function loadDemoData() {
  console.log('Loading demo data...');
  
  // Simulate data loading
  setTimeout(() => {
    console.log('Demo data loaded successfully');
  }, 1000);
}

// Load demo data on page load
window.addEventListener('load', () => {
  loadDemoData();
});
