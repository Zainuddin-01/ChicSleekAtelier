
    // ─── Cursor ───
    const cursor = document.getElementById('cursor');
    const ring = document.getElementById('cursorRing');
    let mx = 0, my = 0, rx = 0, ry = 0;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
    function animateCursor() {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      cursor.style.left = mx + 'px';
      cursor.style.top = my + 'px';
      ring.style.left = rx + 'px';
      ring.style.top = ry + 'px';
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // ─── Scroll Navbar ───
    window.addEventListener('scroll', () => {
      document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 40);
    });

    // ─── Scroll Reveal ───
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.1 });
    reveals.forEach(el => observer.observe(el));

    // ─── Mobile Menu ───
    let menuOpen = false;
    function toggleMobileMenu() {
      menuOpen = !menuOpen;
      document.getElementById('mobileMenu').classList.toggle('open', menuOpen);
    }
    function closeMobileMenu() {
      menuOpen = false;
      document.getElementById('mobileMenu').classList.remove('open');
    }

    // ─── Bag Counter ───
    let bagCount = 0;
    function addToBag(name) {
      bagCount++;
      document.getElementById('bagCount').textContent = bagCount;
      showToast(`"${name}" added to bag`);
    }
    function addToBagFromModal() {
      const name = document.getElementById('modalName').textContent;
      bagCount++;
      document.getElementById('bagCount').textContent = bagCount;
      closeModal();
      showToast(`"${name}" added to bag`);
    }

    // ─── Toast ───
    let toastTimer;
    function showToast(msg) {
      clearTimeout(toastTimer);
      document.getElementById('toastMsg').textContent = msg;
      const t = document.getElementById('toast');
      t.classList.add('show');
      toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
    }

    // ─── Quick View Modal ───
    function openModal(card) {
        // 1. Update all the text content from dataset attributes
        document.getElementById('modalName').textContent = card.dataset.name;
        document.getElementById('modalColor').textContent = card.dataset.color;
        document.getElementById('modalPricePkr').textContent = card.dataset.pkr;
        document.getElementById('modalPriceUsd').textContent = card.dataset.usd;
        document.getElementById('modalDesc').innerHTML = card.dataset.desc;
      
        // 2. Find the image inside the clicked card and update the modal image
        const cardImgSrc = card.querySelector('.product-img').getAttribute('src');
        const modalImg = document.querySelector('#modalImage img');
        if (modalImg && cardImgSrc) {
          modalImg.src = cardImgSrc;
          modalImg.alt = card.dataset.name; // Keep accessibility clean
        }
      
        // 3. Open the modal
        document.getElementById('modalOverlay').classList.add('active');
        document.body.style.overflow = 'hidden';
      }
      
      function closeModal() {
        document.getElementById('modalOverlay').classList.remove('active');
        document.body.style.overflow = '';
      }
      
      // Close on background click
      document.getElementById('modalOverlay').addEventListener('click', function(e) {
        if (e.target === this) closeModal();
      });
      
      // Close on Escape key
      document.addEventListener('keydown', e => { 
        if (e.key === 'Escape') closeModal(); 
      });
    // ─── Wishlist Toggle ───
    function toggleWishlist(btn) {
      btn.classList.toggle('active');
      const active = btn.classList.contains('active');
      const svg = btn.querySelector('svg');
      svg.setAttribute('fill', active ? '#D4AF37' : 'none');
      showToast(active ? 'Added to Wishlist ♥' : 'Removed from Wishlist');
    }

    // ─── Newsletter ───
    function subscribeNewsletter() {
      const email = document.getElementById('newsletterEmail').value;
      if (email && email.includes('@')) {
        showToast('Welcome to the edit, darling.');
        document.getElementById('newsletterEmail').value = '';
      } else {
        showToast('Please enter a valid email');
      }
    }
    document.getElementById('newsletterEmail').addEventListener('keydown', e => {
      if (e.key === 'Enter') subscribeNewsletter();
    });
