// DATA RECENT PROJECTS (Hasil Proyek Nyata Ridho Ardi di PT Sugity Creatives)
const projectsData = [
  {
    id: 1,
    title: "Digital Meeting Assistant",
    subtitle: "Web System, Meeting & Task Management",
    category: "web",
    categoryLabel: "WEB APPLICATION",
    image: "assets/images/project-meeting-assistant.jpg",
    description: "Sistem aplikasi web 'Digital Meeting Assistant' yang dikembangkan untuk PT Sugity Creatives dengan tagline 'Your Partner to empowering Efficient Meetings through Digital Way'. Berfungsi untuk memfasilitasi efisiensi operasional rapat kerja: penjadwalan meeting baru, histori meeting, manajemen notulensi (MOM), kalender agenda interaktif, serta monitoring metrik tugas (Total Meeting, Completed, Remain, dan Delay) secara real-time.",
    challenge: "Membangun dashboard analitik yang komprehensif dengan integrasi kalender agenda, penghitungan status remain/delay tugas secara otomatis, dan filtering notulensi berdasarkan departemen penanggung jawab (PIC).",
    stack: ["HTML5", "CSS3 / Tailwind", "JavaScript", "PHP", "MySQL", "Dashboard Design"],
    demoUrl: "#",
    githubUrl: "https://github.com"
  },
  {
    id: 2,
    title: "Production Engineering Department Portal",
    subtitle: "Internal Portal, Department Management",
    category: "web",
    categoryLabel: "WEB APPLICATION",
    image: "assets/images/project-sugity-portal.jpg",
    description: "Portal web satu pintu terpadu (single portal hub) untuk departemen Production Engineering di PT Sugity Creatives. Mengintegrasikan seluruh kebutuhan modul kerja operasional dalam satu antarmuka modern yang terorganisir: Attendance (Presensi), Production Control, Project Preparation, Budget Control, Gorika Activity, hingga People Development.",
    challenge: "Merancang tata letak antarmuka kartu modular yang clean, responsif, dan mudah diakses oleh seluruh member staf departemen dengan sistem otentikasi role pengguna.",
    stack: ["HTML5", "CSS3 / Tailwind", "JavaScript", "PHP", "UI/UX Slicing"],
    demoUrl: "#",
    githubUrl: "https://github.com"
  }
];

// INISIALISASI SAAT DOM SIAP
document.addEventListener("DOMContentLoaded", () => {
  initTypewriter();
  initMobileMenu();
  renderProjects("all");
  initFilters();
  initContactForm();
});

// 1. TYPEWRITER EFFECT UNTUK TEKS HERO
function initTypewriter() {
  const el = document.getElementById("typewriter");
  if (!el) return;

  const words = [
    "DEVELOPER",
    "SOFTWARE ENGINEER",
    "WEB SPECIALIST",
    "UI/UX DESIGNER"
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 120;

  function type() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
      el.innerText = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 60;
    } else {
      el.innerText = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 130;
    }

    if (!isDeleting && charIndex === currentWord.length) {
      isDeleting = true;
      typeSpeed = 1800; // Jeda saat kata selesai diketik
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typeSpeed = 400; // Jeda sebelum mengetik kata baru
    }

    setTimeout(type, typeSpeed);
  }

  type();
}

// 2. RENDER KARTU PROYEK (Persis Konsep 2 Gambar Referensi: First 5-Foto Kolase & Second 3-Foto Strip)
function renderProjects(filter = "all") {
  const container = document.getElementById("projectsContainer");
  if (!container) return;

  const filtered = filter === "all"
    ? projectsData
    : projectsData.filter(p => p.category === filter);

  container.innerHTML = filtered.map((item, index) => {
    // Layout 1: First PROJECT (Kiri Teks Minimalis, Kanan 4 Screenshot Asli Utuh Tanpa Terpotong)
    if (index === 0) {
      return `
        <div class="rounded-3xl bg-gradient-to-br from-[#0a1329] via-[#081024] to-[#050a18] border border-brand-border/90 overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 group hover:border-brand-blue/60 transition-all duration-300">
          
          <!-- Left Content (Minimalis Sesuai Referensi 1) -->
          <div class="lg:col-span-4 p-6 sm:p-10 flex flex-col items-center justify-center text-center space-y-4 sm:space-y-5">
            <div>
              <span class="font-script text-3xl sm:text-5xl text-brand-cyan -mb-1 sm:-mb-2 block text-left">First</span>
              <h3 class="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-none">
                PROJECT
              </h3>
            </div>

            <p class="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-xs">
              <span class="text-brand-cyan font-semibold">${item.title}</span> — sistem aplikasi web di PT Sugity Creatives untuk manajemen jadwal meeting, notulensi (MOM), kalender agenda, dan monitoring progres tugas secara real-time.
            </p>
          </div>

          <!-- Right 2x2 Grid: 4 Halaman Asli Utuh (aspect-[1024/490] + object-contain agar tidak terpotong) -->
          <div class="lg:col-span-8 bg-[#0d2252] p-2.5 sm:p-3 border-t lg:border-t-0 lg:border-l border-brand-blue/40 flex items-center">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full">
              
              <div class="aspect-[1024/490] rounded-xl overflow-hidden bg-[#060d1f] cursor-pointer" onclick="openModal(${item.id}, 'assets/images/ma-login.jpg')">
                <img src="assets/images/ma-login.jpg" alt="${item.title} - Halaman Login"
                  class="w-full h-full object-contain hover:scale-[1.03] transition-transform duration-300">
              </div>

              <div class="aspect-[1024/490] rounded-xl overflow-hidden bg-[#060d1f] cursor-pointer" onclick="openModal(${item.id}, '${item.image}')">
                <img src="${item.image}" alt="${item.title} - Dashboard"
                  class="w-full h-full object-contain hover:scale-[1.03] transition-transform duration-300">
              </div>

              <div class="aspect-[1024/490] rounded-xl overflow-hidden bg-[#060d1f] cursor-pointer" onclick="openModal(${item.id}, 'assets/images/ma-task.jpg')">
                <img src="assets/images/ma-task.jpg" alt="${item.title} - Management Task"
                  class="w-full h-full object-contain hover:scale-[1.03] transition-transform duration-300">
              </div>

              <div class="aspect-[1024/490] rounded-xl overflow-hidden bg-[#060d1f] cursor-pointer" onclick="openModal(${item.id}, 'assets/images/ma-riwayat.jpg')">
                <img src="assets/images/ma-riwayat.jpg" alt="${item.title} - Riwayat Rapat"
                  class="w-full h-full object-contain hover:scale-[1.03] transition-transform duration-300">
              </div>

            </div>
          </div>

        </div>
      `;
    }

    // Layout 2: Second PROJECT (Atas Teks Minimalis 2 Kolom, Bawah 3 Foto Horizontal)
    return `
      <div class="rounded-3xl bg-gradient-to-br from-[#0a1329] via-[#081024] to-[#050a18] border border-brand-border/90 overflow-hidden shadow-2xl flex flex-col group hover:border-brand-blue/60 transition-all duration-300">
        
        <!-- Top Content Bar -->
        <div class="p-6 sm:p-12 lg:px-16 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-10 items-center border-b border-brand-blue/40">
          <div class="md:col-span-5 flex flex-col items-center md:items-start text-center md:text-left">
            <div>
              <span class="font-script text-3xl sm:text-5xl text-brand-cyan -mb-1 sm:-mb-2 block text-left">Second</span>
              <h3 class="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-none">
                PROJECT
              </h3>
            </div>
          </div>

          <div class="md:col-span-7 text-center md:text-left">
            <p class="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto md:mx-0">
              <span class="text-brand-cyan font-semibold">${item.title}</span> — portal web internal terpadu untuk departemen Production Engineering di PT Sugity Creatives yang menyatukan modul Attendance, Production Control, Project Preparation, Budget Control, Gorika Activity, hingga People Development.
            </p>
          </div>
        </div>

        <!-- Bottom 3 Horizontal Frames (Utuh Tanpa Terpotong) -->
        <div class="bg-[#0d2252] p-2.5 sm:p-3">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            <div class="aspect-[1024/490] rounded-xl overflow-hidden bg-[#060d1f] cursor-pointer" onclick="openModal(${item.id}, 'assets/images/sp-login.jpg')">
              <img src="assets/images/sp-login.jpg" alt="${item.title} - Sign In"
                class="w-full h-full object-contain hover:scale-[1.03] transition-transform duration-300">
            </div>

            <div class="aspect-[1024/490] rounded-xl overflow-hidden bg-[#060d1f] cursor-pointer" onclick="openModal(${item.id}, '${item.image}')">
              <img src="${item.image}" alt="${item.title} - Portal Utama"
                class="w-full h-full object-contain hover:scale-[1.03] transition-transform duration-300">
            </div>

            <div class="aspect-[1024/490] rounded-xl overflow-hidden bg-[#060d1f] cursor-pointer" onclick="openModal(${item.id}, 'assets/images/sp-attendance.jpg')">
              <img src="assets/images/sp-attendance.jpg" alt="${item.title} - Attendance"
                class="w-full h-full object-contain hover:scale-[1.03] transition-transform duration-300">
            </div>
          </div>
        </div>

      </div>
    `;
  }).join("");

  if (window.lucide) {
    lucide.createIcons();
  }
}

// 3. FILTER TABS
function initFilters() {
  const pills = document.querySelectorAll("#projectFilter .filter-pill");
  pills.forEach(pill => {
    pill.addEventListener("click", () => {
      pills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      const filter = pill.getAttribute("data-filter");
      renderProjects(filter);
    });
  });
}

// 4. MODAL DETAIL PROYEK
function openModal(id, imageOverride = null) {
  const project = projectsData.find(p => p.id === id);
  if (!project) return;

  const modal = document.getElementById("projectModal");
  document.getElementById("modalTitle").innerText = project.title;
  document.getElementById("modalCategory").innerText = project.categoryLabel;
  document.getElementById("modalDescription").innerText = project.description;
  document.getElementById("modalChallenge").innerText = project.challenge;

  // Image preview in modal (utuh tanpa terpotong)
  const imgSrc = imageOverride || project.image;
  const imgBox = document.getElementById("modalImage");
  imgBox.className = "w-full aspect-[1024/490] rounded-2xl overflow-hidden relative border border-brand-border bg-[#060d1f]";
  imgBox.innerHTML = `
    <img src="${imgSrc}" alt="${project.title}" class="w-full h-full object-contain">
  `;

  // Tech stack badges
  const stackBox = document.getElementById("modalStack");
  stackBox.innerHTML = project.stack.map(s => `
    <span class="px-3 py-1 rounded-full text-xs font-semibold bg-brand-blue/15 text-brand-cyan border border-brand-blue/30">
      ${s}
    </span>
  `).join("");

  document.getElementById("modalGithub").href = project.githubUrl;
  document.getElementById("modalDemo").href = project.demoUrl;

  modal.classList.remove("hidden");
  if (window.lucide) lucide.createIcons();
}

function closeModal() {
  const modal = document.getElementById("projectModal");
  modal.classList.add("hidden");
}

// Close on backdrop click
window.addEventListener("click", (e) => {
  const modal = document.getElementById("projectModal");
  if (e.target === modal) closeModal();
});

// Close on ESC key
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// 5. MOBILE MENU TOGGLE
function initMobileMenu() {
  const btn = document.getElementById("mobileMenuBtn");
  const menu = document.getElementById("mobileMenu");
  const links = document.querySelectorAll(".mobile-link");

  if (!btn || !menu) return;

  btn.addEventListener("click", () => {
    menu.classList.toggle("hidden");
  });

  links.forEach(l => {
    l.addEventListener("click", () => {
      menu.classList.add("hidden");
    });
  });
}

// 6. CONTACT FORM (Client-side Direct Mailto)
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !subject || !message) {
      showToast("Harap isi semua kolom!");
      return;
    }

    const targetEmail = "ridho.ardi@example.com";
    const mailtoUrl = `mailto:${targetEmail}?subject=${encodeURIComponent(`[Portofolio] ${subject} - dari ${name}`)}&body=${encodeURIComponent(`Halo Ridho,\n\nSaya ${name}.\n\n${message}`)}`;

    window.location.href = mailtoUrl;
    showToast("Membuka aplikasi email...");
    form.reset();
  });
}

// 7. DOWNLOAD CV ACTION
function downloadCV() {
  showToast("Mengunduh CV... Pastikan cv.pdf ada di folder.");
  const link = document.createElement("a");
  link.href = "cv.pdf";
  link.download = "CV_Ridho_Ardi_Teknik_Informatika.pdf";
  link.click();
}

// 8. TOAST HELPER
function showToast(message) {
  const toast = document.getElementById("toast");
  const msgEl = document.getElementById("toastMsg");
  if (!toast || !msgEl) return;

  msgEl.innerText = message;
  toast.classList.remove("hidden");

  setTimeout(() => {
    toast.classList.add("hidden");
  }, 3500);
}
