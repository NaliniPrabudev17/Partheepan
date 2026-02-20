(function () {
  'use strict';

  // ----- Smooth scroll for anchor links -----
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Close mobile menu if open
        var header = document.querySelector('.header');
        if (header && header.classList.contains('open')) {
          header.classList.remove('open');
        }
      }
    });
  });

  // ----- Mobile menu toggle -----
  var menuToggle = document.getElementById('menuToggle');
  var header = document.querySelector('.header');
  if (menuToggle && header) {
    menuToggle.addEventListener('click', function () {
      header.classList.toggle('open');
      var isOpen = header.classList.contains('open');
      menuToggle.setAttribute('aria-expanded', isOpen);
    });
  }

  // ----- Testimonial slider -----
  var track = document.getElementById('testimonialsTrack');
  var prevBtn = document.getElementById('testimonialPrev');
  var nextBtn = document.getElementById('testimonialNext');

  if (track && prevBtn && nextBtn) {
    var cards = track.querySelectorAll('.testimonial-card');
    var total = cards.length;
    var cardWidth = 0;
    var currentIndex = 0;

    function getScrollPosition() {
      return track.scrollLeft;
    }

    function getCardWidth() {
      return track ? track.clientWidth : 0;
    }

    function scrollToIndex(index) {
      if (index < 0) index = 0;
      if (index >= total) index = total - 1;
      currentIndex = index;
      cardWidth = getCardWidth();
      track.scrollTo({ left: currentIndex * cardWidth, behavior: 'smooth' });
    }

    prevBtn.addEventListener('click', function () {
      scrollToIndex(currentIndex - 1);
    });

    nextBtn.addEventListener('click', function () {
      scrollToIndex(currentIndex + 1);
    });

    // Optional: update current index on scroll (user swipe/scroll)
    track.addEventListener('scroll', function () {
      cardWidth = getCardWidth();
      if (cardWidth > 0) {
        currentIndex = Math.round(getScrollPosition() / cardWidth);
        if (currentIndex >= total) currentIndex = total - 1;
        if (currentIndex < 0) currentIndex = 0;
      }
    });

    // Optional: auto-advance every 5 seconds
    setInterval(function () {
      var next = currentIndex + 1;
      if (next >= total) next = 0;
      scrollToIndex(next);
    }, 5000);
  }
})();
