/* ============================================
   iina Hair Salon - Main JavaScript
   ============================================ */

(function () {
  'use strict';

  // ===== Header scroll effect =====
  const header = document.getElementById('header');

  function handleHeaderScroll() {
    if (window.scrollY > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });

  // ===== Hamburger menu =====
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('active');
      mobileNav.classList.toggle('active');
      document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile nav on link click
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ===== Smooth scroll for anchor links =====
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;

      var target = document.querySelector(targetId);
      if (target) {
        var headerHeight = header ? header.offsetHeight : 0;
        var targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ===== Menu tabs =====
  var menuTabs = document.querySelectorAll('.menu-tab');
  var menuPanels = document.querySelectorAll('.menu-panel');

  menuTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var targetTab = this.getAttribute('data-tab');

      // Update tab active state
      menuTabs.forEach(function (t) { t.classList.remove('active'); });
      this.classList.add('active');

      // Update panel visibility
      menuPanels.forEach(function (panel) {
        panel.classList.remove('active');
      });

      var targetPanel = document.getElementById('tab-' + targetTab);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }
    });
  });

  // ===== Gallery filter =====
  var filterBtns = document.querySelectorAll('.gallery-filter-btn');
  var galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = this.getAttribute('data-filter');

      // Update button active state
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      this.classList.add('active');

      // Filter gallery items
      galleryItems.forEach(function (item) {
        if (filter === 'all' || item.getAttribute('data-category') === filter) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  // ===== Scroll animations =====
  var animElements = document.querySelectorAll('[data-anim]');

  function checkAnimations() {
    var windowHeight = window.innerHeight;
    var triggerPoint = windowHeight * 0.85;

    animElements.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < triggerPoint) {
        var delay = el.getAttribute('data-delay') || 0;
        setTimeout(function () {
          el.classList.add('visible');
        }, parseInt(delay));
      }
    });
  }

  window.addEventListener('scroll', checkAnimations, { passive: true });
  window.addEventListener('load', checkAnimations);

  // ===== Floating LINE button =====
  var floatingLine = document.getElementById('floatingLine');

  function handleFloatingBtn() {
    if (window.scrollY > 600) {
      floatingLine.classList.add('visible');
    } else {
      floatingLine.classList.remove('visible');
    }
  }

  if (floatingLine) {
    window.addEventListener('scroll', handleFloatingBtn, { passive: true });
  }

  // ===== Active nav link on scroll =====
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav-link');

  function highlightNavLink() {
    var scrollPos = window.scrollY + 100;

    sections.forEach(function (section) {
      var sectionTop = section.offsetTop;
      var sectionHeight = section.offsetHeight;
      var sectionId = section.getAttribute('id');

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + sectionId) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightNavLink, { passive: true });

})();
