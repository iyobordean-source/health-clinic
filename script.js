/* ==================== DATA ==================== */
const SERVICES = [
  {
    icon: 'favorite',
    color: '#ef476f',
    bg: 'rgba(239,71,111,0.12)',
    title: 'Cardiology',
    desc: 'Advanced heart care with state-of-the-art diagnostic imaging, interventional procedures, and comprehensive cardiac rehabilitation.',
  },
  {
    icon: 'psychology',
    color: '#118ab2',
    bg: 'rgba(17,138,178,0.12)',
    title: 'Neurology',
    desc: 'Expert care for neurological conditions including stroke, epilepsy, Parkinson\'s disease, and complex cognitive disorders.',
  },
  {
    icon: 'biotech',
    color: '#06d6a0',
    bg: 'rgba(6,214,160,0.12)',
    title: 'Oncology',
    desc: 'Precision cancer treatment with cutting-edge immunotherapy, targeted therapy, and personalized treatment protocols.',
  },
  {
    icon: 'child_care',
    color: '#ffd166',
    bg: 'rgba(255,209,102,0.12)',
    title: 'Pediatrics',
    desc: 'Compassionate and specialized healthcare for children from newborns through adolescence, focused on healthy development.',
  },
  {
    icon: 'visibility',
    color: '#06c9a8',
    bg: 'rgba(6,201,168,0.12)',
    title: 'Ophthalmology',
    desc: 'Complete eye care services including LASIK surgery, cataract removal, retinal treatments, and preventive screenings.',
  },
  {
    icon: 'healing',
    color: '#a78bfa',
    bg: 'rgba(167,139,250,0.12)',
    title: 'Orthopedics',
    desc: 'Expert treatment for bones, joints, and muscles. From sports injuries to complex joint replacements and rehabilitation.',
  },
];

const STATS = [
  { num: '25K+', label: 'Patients Treated' },
  { num: '98%', label: 'Patient Satisfaction' },
  { num: '120+', label: 'Specialist Doctors' },
  { num: '15+', label: 'Years of Excellence' },
];

const TEAM = [
  {
    name: 'Dr. Sarah Chen',
    role: 'Chief Cardiologist',
    img: 'https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: '4.9',
  },
  {
    name: 'Dr. Marcus Webb',
    role: 'Head of Neurology',
    img: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: '4.8',
  },
  {
    name: 'Dr. Priya Sharma',
    role: 'Oncology Director',
    img: 'https://images.pexels.com/photos/5452268/pexels-photo-5452268.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: '4.9',
  },
  {
    name: 'Dr. James Rivera',
    role: 'Orthopedic Surgeon',
    img: 'https://images.pexels.com/photos/4225880/pexels-photo-4225880.jpeg?auto=compress&cs=tinysrgb&w=600',
    rating: '4.7',
  },
];

const TESTIMONIALS = [
  {
    text: "The care I received at MediCare+ was absolutely exceptional. The doctors took time to explain everything thoroughly and made me feel completely at ease throughout my treatment.",
    name: 'Emily Johnson',
    role: 'Cardiac Patient',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    text: "World-class facilities and an incredibly talented medical team. After my knee surgery, the rehabilitation program had me back on my feet faster than I ever imagined possible.",
    name: 'Robert Martinez',
    role: 'Orthopedic Patient',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    text: "From diagnosis to treatment, every step was handled with precision and compassion. MediCare+ truly sets the standard for modern healthcare. I can't recommend them enough.",
    name: 'Aisha Patel',
    role: 'Oncology Patient',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    text: "The pediatric team is outstanding. My daughter was scared at first, but the doctors and nurses made her laugh and feel safe. The experience was wonderful for our whole family.",
    name: 'Daniel Kim',
    role: 'Parent',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    text: "Cutting-edge technology combined with genuine human care. The neurology department diagnosed and treated my condition when three other hospitals had missed it entirely.",
    name: 'Sophie Laurent',
    role: 'Neurology Patient',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
];

const MARQUEE_ITEMS = [
  { icon: 'verified', text: 'JCI Accredited Facility' },
  { icon: 'science', text: 'Advanced Research Center' },
  { icon: 'local_hospital', text: '24/7 Emergency Services' },
  { icon: 'star', text: 'Top-Rated Hospital 2024' },
  { icon: 'health_and_safety', text: 'ISO 9001 Certified' },
  { icon: 'emoji_events', text: 'Best Healthcare Provider' },
  { icon: 'groups', text: '120+ Specialist Doctors' },
  { icon: 'schedule', text: 'Same-Day Appointments' },
];

const ABOUT_FEATURES = [
  { icon: 'biotech', title: 'Advanced Technology', desc: 'MRI, CT, robotic surgery' },
  { icon: 'support_agent', title: '24/7 Support', desc: 'Round-the-clock care team' },
  { icon: 'local_pharmacy', title: 'In-House Pharmacy', desc: 'Full dispensary on site' },
  { icon: 'flight_takeoff', title: 'Medical Tourism', desc: 'International patient care' },
];

const PERKS = [
  { icon: 'event_available', color: '#06c9a8', bg: 'rgba(6,201,168,0.12)', title: 'Easy Online Booking', desc: 'Schedule your appointment in minutes with our streamlined digital booking system.' },
  { icon: 'speed', color: '#118ab2', bg: 'rgba(17,138,178,0.12)', title: 'Fast Consultations', desc: 'Get seen by a specialist within 48 hours. No long waiting lists or delays.' },
  { icon: 'lock', color: '#a78bfa', bg: 'rgba(167,139,250,0.12)', title: 'Privacy Guaranteed', desc: 'Your medical data is protected with bank-level encryption and strict confidentiality.' },
];

const CONTACT_INFO = [
  { icon: 'location_on', label: 'Address', value: '2400 Medical Center Drive, Suite 100\nNew York, NY 10001' },
  { icon: 'phone', label: 'Phone', value: '+1 (800) 555-CARE\n+1 (212) 555-0190' },
  { icon: 'mail', label: 'Email', value: 'hello@medicare-plus.com\nurgent@medicare-plus.com' },
  { icon: 'schedule', label: 'Hours', value: 'Mon – Fri: 7AM – 10PM\nSat – Sun: 8AM – 6PM' },
];

/* ==================== UTILITIES ==================== */
function smoothScroll(target) {
  const element = document.querySelector(target);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/* ==================== RENDER FUNCTIONS ==================== */
function renderServices() {
  const grid = document.getElementById('servicesGrid');
  grid.innerHTML = SERVICES.map((s, i) => `
    <div class="service-card reveal" style="transition-delay: ${i * 0.1}s">
      <div class="service-icon-wrap" style="background: ${s.bg}">
        <span class="material-icons-round" style="color: ${s.color}">${s.icon}</span>
      </div>
      <h3 class="service-title">${s.title}</h3>
      <p class="service-desc">${s.desc}</p>
      <div class="service-link">
        Learn more
        <span class="material-icons-round">arrow_forward</span>
      </div>
    </div>
  `).join('');
}

function renderStats() {
  const grid = document.getElementById('statsGrid');
  grid.innerHTML = STATS.map(s => `
    <div class="stat-item reveal">
      <div class="stat-num" style="color: var(--accent)">${s.num}</div>
      <div class="stat-label">${s.label}</div>
    </div>
  `).join('');
}

function renderTeam() {
  const grid = document.getElementById('teamGrid');
  grid.innerHTML = TEAM.map((doc, i) => `
    <div class="team-card reveal" style="transition-delay: ${i * 0.12}s">
      <div class="team-image-wrap">
        <img src="${doc.img}" alt="${doc.name}" class="team-image">
        <div class="team-image-overlay"></div>
        <div class="team-socials">
          <div class="team-social-btn"><span class="material-icons-round">linkedin</span></div>
          <div class="team-social-btn"><span class="material-icons-round">mail</span></div>
          <div class="team-social-btn"><span class="material-icons-round">calendar_month</span></div>
        </div>
      </div>
      <div class="team-info">
        <div class="team-name">${doc.name}</div>
        <div class="team-role">${doc.role}</div>
        <div class="team-rating">
          <span class="material-icons-round">star</span>
          <span class="material-icons-round">star</span>
          <span class="material-icons-round">star</span>
          <span class="material-icons-round">star</span>
          <span class="material-icons-round">star</span>
          <span>${doc.rating}</span>
        </div>
      </div>
    </div>
  `).join('');
}

function renderTestimonials() {
  const track = document.getElementById('testimonialTrack');
  const doubled = [...TESTIMONIALS, ...TESTIMONIALS];
  track.innerHTML = doubled.map(t => `
    <div class="testimonial-card">
      <div class="testimonial-stars">
        <span class="material-icons-round">star</span>
        <span class="material-icons-round">star</span>
        <span class="material-icons-round">star</span>
        <span class="material-icons-round">star</span>
        <span class="material-icons-round">star</span>
      </div>
      <p class="testimonial-text">"${t.text}"</p>
      <div class="testimonial-author">
        <img src="${t.avatar}" alt="${t.name}" class="testimonial-avatar">
        <div>
          <div class="testimonial-name">${t.name}</div>
          <div class="testimonial-role">${t.role}</div>
        </div>
      </div>
    </div>
  `).join('');
}

function renderMarquee() {
  const track = document.getElementById('marqueeTrack');
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  track.innerHTML = doubled.map(item => `
    <div class="marquee-item">
      <span class="material-icons-round">${item.icon}</span>
      ${item.text}
    </div>
  `).join('');
}

function renderAboutFeatures() {
  const container = document.getElementById('aboutFeatures');
  container.innerHTML = ABOUT_FEATURES.map(f => `
    <div class="about-feature">
      <div class="about-feature-icon">
        <span class="material-icons-round">${f.icon}</span>
      </div>
      <div>
        <div class="about-feature-title">${f.title}</div>
        <div class="about-feature-desc">${f.desc}</div>
      </div>
    </div>
  `).join('');
}

function renderPerks() {
  const container = document.getElementById('perksContainer');
  container.innerHTML = PERKS.map(p => `
    <div class="perk-item">
      <div class="perk-icon" style="background: ${p.bg}">
        <span class="material-icons-round" style="color: ${p.color}">${p.icon}</span>
      </div>
      <div>
        <div class="perk-title">${p.title}</div>
        <div class="perk-desc">${p.desc}</div>
      </div>
    </div>
  `).join('');
}

function renderContactInfo() {
  const container = document.getElementById('contactInfo');
  container.innerHTML = CONTACT_INFO.map(item => `
    <div class="contact-item reveal-left">
      <div class="contact-icon">
        <span class="material-icons-round">${item.icon}</span>
      </div>
      <div>
        <div class="contact-label">${item.label}</div>
        <div class="contact-value">${item.value}</div>
      </div>
    </div>
  `).join('');
}

function populateServices() {
  const select = document.getElementById('serviceSelect');
  SERVICES.forEach(s => {
    const option = document.createElement('option');
    option.value = s.title;
    option.textContent = s.title;
    select.appendChild(option);
  });
}

/* ==================== PARTICLES ==================== */
function generateParticles() {
  const container = document.getElementById('particles');
  for (let i = 0; i < 20; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.setProperty('--dur', (6 + Math.random() * 8) + 's');
    particle.style.setProperty('--delay', (-Math.random() * 10) + 's');
    particle.style.setProperty('--dx', (Math.random() - 0.5) * 200 + 'px');
    particle.style.width = (2 + Math.random() * 3) + 'px';
    particle.style.height = particle.style.width;
    container.appendChild(particle);
  }
}

/* ==================== NAVBAR ==================== */
function setupNavbar() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  navToggle.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.style.display = 'none';
    });
  });
}

/* ==================== SCROLL TO TOP ==================== */
function setupScrollTop() {
  const scrollTopBtn = document.getElementById('scrollTopBtn');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ==================== INTERSECTION OBSERVER ==================== */
function setupRevealAnimation() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
  );

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    observer.observe(el);
  });
}

/* ==================== FORM HANDLING ==================== */
function handleFormSubmit(event) {
  event.preventDefault();
  const form = document.getElementById('appointmentForm');

  // Get form data
  const formData = new FormData(form);
  const data = {
    name: formData.get('name'),
    phone: formData.get('phone'),
    email: formData.get('email'),
    service: formData.get('service'),
    date: formData.get('date'),
    message: formData.get('message'),
  };

  console.log('Appointment Request:', data);

  // Show notification
  const notification = document.getElementById('notification');
  notification.classList.add('show');
  setTimeout(() => {
    notification.classList.remove('show');
  }, 4500);

  // Reset form
  form.reset();
}

/* ==================== INITIALIZATION ==================== */
document.addEventListener('DOMContentLoaded', () => {
  renderServices();
  renderStats();
  renderTeam();
  renderTestimonials();
  renderMarquee();
  renderAboutFeatures();
  renderPerks();
  renderContactInfo();
  populateServices();
  generateParticles();
  setupNavbar();
  setupScrollTop();
  setupRevealAnimation();
});
