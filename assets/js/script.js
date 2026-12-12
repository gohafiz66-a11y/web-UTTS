
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });

    document.querySelectorAll('#navMenu a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });

    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('#navMenu a');

    window.addEventListener('scroll', () => {
      let current = '';

      sections.forEach(sec => {
        const top = sec.offsetTop - 120;
        if (scrollY >= top) {
          current = sec.getAttribute('id');
        }
      });

      navLinks.forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href') === '#' + current) {
          a.classList.add('active');
        }
      });

      const backTop = document.getElementById('backTop');
      if (backTop) {
        backTop.style.display = scrollY > 500 ? 'block' : 'none';
      }
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('show');
        }
      });
    }, { threshold: 0.15 });

    document
      .querySelectorAll('.skill-card, .hobi-card, .keluarga-card, .tentang-item, .timeline-item, .mondok-item')
      .forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
      });

    document.body.insertAdjacentHTML(
      'beforeend',
      '<button id="backTop"><i class="fas fa-arrow-up"></i></button>'
    );

    document.addEventListener('click', (e) => {
      if (e.target.closest('#backTop')) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  