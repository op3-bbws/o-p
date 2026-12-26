// assets/js/layout.js
import { logout, getDriveImageUrl } from './supabase.js';
import { toast } from './ui.js';

const escapeAttr = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

export function renderLayout(activeMenu, pageTitle, profile, options = {}) {
  const { showSync = false, onSync = null } = options;
  if (['tugas','laporan','raport'].includes(activeMenu)) activeMenu = 'form';
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');

  // 1. Render Sidebar Desktop
  const sidebarEl = document.getElementById('app-sidebar');
  if (sidebarEl) {
    const foto = profile?.foto_apps || profile?.foto_pegawai || 'assets/img/pegawai.png';
    sidebarEl.innerHTML = `
      <aside class="sidebar">
        <div class="flex items-center gap-3 px-2 mb-8">
          <img src="${escapeAttr(foto)}" onerror="this.src='assets/img/pegawai.png'" alt="Logo" class="w-10 h-10 rounded-xl bg-white/10 p-1 object-cover">
          <div>
            <h1 class="text-white font-extrabold text-sm leading-tight">BBWS Brantas</h1>
            <p class="text-[10px] text-amber-300 font-bold">PUPR • Pelaporan OP</p>
          </div>
        </div>
        <nav class="flex-1 space-y-1">
<a href="home.html" class="sidebar-menu ${activeMenu === 'home' ? 'active' : ''}"><i data-lucide="house" class="w-6 h-6"></i><span>Beranda</span></a>
<a href="peta.html" class="sidebar-menu ${activeMenu === 'peta' ? 'active' : ''}"><i data-lucide="map" class="w-6 h-6"></i><span>Peta</span></a>
<a href="kamera.html" class="sidebar-menu ${activeMenu === 'kamera' ? 'active' : ''}"><i data-lucide="camera" class="w-6 h-6"></i><span>Kamera</span></a>
<a href="form.html" class="sidebar-menu ${activeMenu === 'form' ? 'active' : ''}"><i data-lucide="clipboard-list" class="w-6 h-6"></i><span>Form</span></a>
<a href="profile.html" class="sidebar-menu ${activeMenu === 'profile' ? 'active' : ''}"><i data-lucide="user" class="w-6 h-6"></i><span>Profil</span></a>
${profile?.role === 'admin' ? `
          <a href="admin-pegawai.html" class="sidebar-menu ${activeMenu === 'admin' ? 'active' : ''}">
            <i data-lucide="settings" class="w-5 h-5"></i> Admin
          </a>
          ` : ''}
        </nav>
        <div class="mt-auto pt-4 border-t border-white/10">
          <button id="btnLogoutGlobal" class="flex items-center gap-3 w-full px-4 py-3 text-red-300 hover:text-white hover:bg-red-500/20 rounded-xl transition text-sm font-bold">
            <i data-lucide="log-out" class="w-5 h-5"></i> Keluar Sesi
          </button>
        </div>
      </aside>
    `;
  }

  // 2. Render Header Mobile
  const headerEl = document.getElementById('app-header');
  if (headerEl) {
    const foto = profile?.foto_apps || profile?.foto_pegawai || 'assets/img/pegawai.png';
    headerEl.innerHTML = `
      <header class="mobile-header" id="mobileHeader">
        <a href="profile.html" class="w-9 h-9 rounded-full overflow-hidden ring-2 ring-white/80 shadow-xs shrink-0 ios-tap z-10">
          <img src="${escapeAttr(foto)}" onerror="this.src='assets/img/pegawai.png'" class="w-full h-full object-cover">
        </a>
        <span class="nav-center-title" id="navCenterTitle">${escapeAttr(pageTitle)}</span>
        <div class="flex items-center gap-1 z-10">
          ${showSync ? `
          <button id="btnMobileSync" aria-label="Sinkronkan" class="toolbar-reveal-btn w-8 h-8 rounded-full bg-white dark:bg-[#2C2C2E] border border-black/10 dark:border-white/15 shadow-xs flex items-center justify-center text-[#007AFF] ios-tap">
            <i id="mobileSyncIcon" data-lucide="refresh-cw" class="w-[15px] h-[15px]"></i>
          </button>
          ` : ''}
          <button id="btnThemeMobile" aria-label="Ganti Tema" class="w-8 h-8 rounded-full bg-white dark:bg-[#2C2C2E] border border-black/10 dark:border-white/15 shadow-xs flex items-center justify-center text-[var(--text-main)] ios-tap">
            <i id="iconThemeMobile" data-lucide="sun" class="w-[15px] h-[15px]"></i>
          </button>
        </div>
      </header>
    `;
  }

  // 3. Render Bottom Nav Mobile
  const navEl = document.getElementById('app-bottom-nav');
  if (navEl) {
    navEl.innerHTML = `
      <nav class="bottom-nav" id="bottomNav">
        <div class="pill-expand-trigger" id="pillExpandTrigger" title="Buka Menu Navigasi">
          <i data-lucide="layout-grid" class="w-6 h-6"></i>
        </div>
        <div class="nav-items-wrapper">
<a href="home.html" class="nav-item ${activeMenu === 'home' ? 'active' : ''}"><i data-lucide="house" class="w-6 h-6"></i><span>Beranda</span></a>
<a href="peta.html" class="nav-item ${activeMenu === 'peta' ? 'active' : ''}"><i data-lucide="map" class="w-6 h-6"></i><span>Peta</span></a>
<a href="kamera.html" class="nav-item ${activeMenu === 'kamera' ? 'active' : ''}"><i data-lucide="camera" class="w-6 h-6"></i><span>Kamera</span></a>
<a href="form.html" class="nav-item ${activeMenu === 'form' ? 'active' : ''}"><i data-lucide="clipboard-list" class="w-6 h-6"></i><span>Form</span></a>
<a href="profile.html" class="nav-item ${activeMenu === 'profile' ? 'active' : ''}"><i data-lucide="user" class="w-6 h-6"></i><span>Profil</span></a>
</div>
      </nav>
    `;
  }

  // 4. Inisialisasi
  if (window.lucide) lucide.createIcons();
  initScrollInteractions(options.alwaysShowCenterTitle || false);
  initLogoutEvent();
  initThemeToggle();
  initSyncEvent(onSync);

  document.body.classList.add('app-ready');
}

// ==========================================
// SCROLL HANDLER
// ==========================================
let scrollListenerAdded = false;
function initScrollInteractions(alwaysShowCenterTitle = false) {
  if (scrollListenerAdded) return;
  scrollListenerAdded = true;

  let lastScrollY = window.scrollY;
  const nav = document.getElementById('bottomNav');
  const header = document.getElementById('mobileHeader');
  const largeTitle = document.getElementById('largeTitleBlock');
  const collapseThreshold = 42;
  const desktopMQ = window.matchMedia('(min-width: 1024px)');

  if (!nav || !header) return;

  const onScroll = () => {
    const currentY = Math.max(window.scrollY, 0);
    const collapsed = currentY > collapseThreshold || alwaysShowCenterTitle;
    header.classList.toggle('scrolled', collapsed);

    if (largeTitle) {
      if (desktopMQ.matches) {
        largeTitle.style.opacity = '';
        largeTitle.style.transform = '';
      } else if (collapsed) {
        largeTitle.style.opacity = '0';
        largeTitle.style.transform = 'translateY(-10px) scale(0.95)';
      } else {
        const p = currentY / collapseThreshold;
        largeTitle.style.opacity = String(1 - p);
        largeTitle.style.transform = `translateY(${-p * 10}px) scale(${1 - p * 0.05})`;
      }
    }

    if (currentY > lastScrollY && currentY > 50) nav.classList.add('collapsed');
    else if (currentY < lastScrollY - 10 || currentY <= 15) nav.classList.remove('collapsed');
    lastScrollY = currentY;
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  nav.addEventListener('click', (e) => {
    if (nav.classList.contains('collapsed')) {
      e.preventDefault();
      e.stopPropagation();
      nav.classList.remove('collapsed');
    }
  });
}

// ==========================================
// LOGOUT & THEME TOGGLE & SYNC
// ==========================================
function initLogoutEvent() {
  document.getElementById('btnLogoutGlobal')?.addEventListener('click', async () => {
    if (confirm('Keluar dari sesi BBWS Brantas?')) {
      await logout();
    }
  });
}

function initThemeToggle() {
  const btn = document.getElementById('btnThemeMobile');
  const icon = document.getElementById('iconThemeMobile');
  if (icon) {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    icon.setAttribute('data-lucide', isDark ? 'moon' : 'sun');
    if (window.lucide) lucide.createIcons();
  }

  btn?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('bbws_theme', next);
    if (icon) {
      icon.setAttribute('data-lucide', next === 'dark' ? 'moon' : 'sun');
      if (window.lucide) lucide.createIcons();
    }
  });
}

function initSyncEvent(onSync) {
  if (!onSync) return;
  const btnMobile = document.getElementById('btnMobileSync');
  const btnDesktop = document.getElementById('btnRefresh');
  if (btnMobile) btnMobile.addEventListener('click', onSync);
  if (btnDesktop) btnDesktop.addEventListener('click', onSync);
}

export function updateLayoutProfile(profile, pageTitle) {
  if (!profile) return;
  const foto = profile?.foto_apps || profile?.foto_pegawai || 'assets/img/pegawai.png';
  const img = document.querySelector('#app-header img');
  if (img) img.src = foto;
}
