/* ==========================================================================
   ADVTECH Static Website Interactions
   - Mobile menu toggle
   - Active navigation spy on scroll
   - SignaWay interactive QR route preview
   - Product category filtering & detail modal
   - Signa software overview modal
   - Quote form validation & instant confirmation
   - Subtle scroll reveal animations
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- 1. Header Scroll Shadow & Mobile Nav ---------- */
  const header = document.querySelector('.site-header');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');

  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  }
  window.addEventListener('scroll', updateHeaderState, { passive: true });
  updateHeaderState();

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
      mobileNav.hidden = isOpen;
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  /* ---------- 2. Active Nav Link on Scroll ---------- */
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const observedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = '#' + entry.target.id;
            navLinks.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === id));
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    observedSections.forEach((sec) => navObserver.observe(sec));
  }

  /* ---------- 3. SignaWay Interactive Route Preview ---------- */
  const routeData = {
    noi: {
      floor: 'Tầng 2 · Khu A',
      title: 'Phòng khám 204 — Khoa Nội Tổng Hợp',
      time: '~ 2 phút đi bộ',
      steps: [
        'Đi thẳng 25m từ Sảnh chính theo biển hộp thả treo hướng <strong>Thang máy A</strong>.',
        'Lên <strong>Tầng 2</strong>, rẽ phải theo bảng chỉ dẫn màu cam.',
        'Phòng 204 nằm bên tay trái, đối diện khu chờ trung tâm.'
      ]
    },
    cdha: {
      floor: 'Tầng 1 · Khu B',
      title: 'Trung tâm Chẩn đoán hình ảnh (X-Quang / MRI)',
      time: '~ 1 phút đi bộ',
      steps: [
        'Từ Sảnh chính đi thẳng qua quầy tiếp đón theo tuyến chỉ dẫn <strong>Khu B</strong>.',
        'Rẽ trái tại ngã ba hành lang có biển thả treo <strong>Chẩn đoán hình ảnh</strong>.',
        'Quầy đăng ký chụp chiếu nằm ngay phía trước 15m.'
      ]
    },
    xetnghiem: {
      floor: 'Tầng 3 · Khu A',
      title: 'Khu Lấy mẫu & Khoa Xét nghiệm',
      time: '~ 3 phút đi bộ',
      steps: [
        'Di chuyển tới cụm <strong>Thang máy A</strong> (cuối sảnh chính bên phải).',
        'Lên <strong>Tầng 3</strong>, đi thẳng 20m theo biển tầng dẫn hướng.',
        'Quầy lấy số xét nghiệm nằm ngay bên phải hành lang.'
      ]
    }
  };

  const routeTabs = document.querySelectorAll('.route-tab');
  const routeResult = document.getElementById('signaRouteResult');

  routeTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.route;
      const item = routeData[key];
      if (!item || !routeResult) return;

      routeTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      routeResult.innerHTML = `
        <div class="route-dest">
          <div>
            <span class="route-floor">${item.floor}</span>
            <strong>${item.title}</strong>
          </div>
          <span class="route-time">${item.time}</span>
        </div>
        <ol class="route-steps">
          ${item.steps.map((s) => `<li>${s}</li>`).join('')}
        </ol>
      `;
    });
  });

  /* ---------- 4. Product Filter & Detail Modal ---------- */
  const productDetails = {
    'bien-phong': {
      title: 'Biển phòng',
      material: 'Inox 304 xước & Mica đúc / In UV',
      img: 'assets/images/bien-phong.jpg',
      desc: 'Thiết kế tinh gọn, độ tương phản cao giúp dễ dàng nhận diện số phòng và tên chức năng từ hành lang. Có phiên bản thanh trượt thay tên linh hoạt cho bệnh viện và tòa nhà văn phòng.',
      specs: [
        'Vật liệu: Inox 304 chống gỉ kết hợp nền mica hoặc nhôm anodized.',
        'Công nghệ thể hiện: Ăn mòn hóa học hoặc In UV phẳng sắc nét.',
        'Tùy chọn tích hợp mã QR SignaWay định danh từng phòng.'
      ]
    },
    'bien-tang': {
      title: 'Biển tầng & Sơ đồ chỉ dẫn',
      material: 'Nhôm định hình module & In UV',
      img: 'assets/images/bien-tang.jpg',
      desc: 'Hệ bảng danh mục tầng đặt tại sảnh thang máy và nút giao hành lang. Cấu trúc thanh module cho phép tháo lắp thay thế từng dòng thông tin khi công trình điều chỉnh sơ đồ khoa phòng.',
      specs: [
        'Khung nhôm định hình sơn tĩnh điện hoặc anodized cao cấp.',
        'Thay đổi nội dung từng thanh độc lập, tiết kiệm chi phí vận hành.',
        'Đồng bộ màu sắc nhận diện thương hiệu của từng đơn vị.'
      ]
    },
    'tha-treo': {
      title: 'Biển hộp thả treo',
      material: 'Khung nhôm định hình & LED âm',
      img: 'assets/images/bien-tha-treo.jpg',
      desc: 'Lắp đặt thả trần dọc các hành lang dài tại bệnh viện, trung tâm y tế và khu thương mại. Ánh sáng LED tán quang đều hai mặt giúp người đi đường định hướng ngay từ xa.',
      specs: [
        'Hiển thị 2 mặt sắc nét với mặt mica dẫn sáng chuyên dụng.',
        'Hệ ty treo inox chắc chắn, thẩm mỹ, dễ bảo trì thay nguồn LED.',
        'Tiết kiệm điện năng, hoạt động ổn định 24/7 trong môi trường y tế.'
      ]
    },
    'quy-trinh': {
      title: 'Biển quy trình',
      material: 'Mica đúc trong suốt & Chốt inox',
      img: 'assets/images/bien-quy-trinh.jpg',
      desc: 'Trình bày quy trình khám chữa bệnh, nội quy khu vực hoặc hướng dẫn giao dịch với bố cục phân cấp rõ ràng, giúp giảm tải câu hỏi lặp lại cho đội ngũ lễ tân.',
      specs: [
        'Mica đúc độ trong cao, bo cạnh an toàn, bắt chốt inox nổi tinh tế.',
        'Hỗ trợ thiết kế đồ họa trực quan (infographic) theo nội dung thực tế.',
        'Dễ dàng vệ sinh khử khuẩn tại hành lang bệnh viện.'
      ]
    },
    'chu-noi': {
      title: 'Bộ chữ nổi',
      material: 'Inox 304 uốn nổi & LED hắt chân',
      img: 'assets/images/chu-noi.jpg',
      desc: 'Tạo điểm nhấn sang trọng cho khu vực quầy lễ tân, sảnh đón tiếp ngân hàng, khu nghỉ dưỡng và mặt tiền trụ sở. Gia công cắt laser fiber và hàn kín chuẩn xác tại xưởng Advtech.',
      specs: [
        'Inox trắng gương, inox xước, inox vàng đồng hoặc thép sơn hấp nhiệt.',
        'Tùy chọn sáng mặt mica hoặc hắt chân LED ánh sáng ấm/trắng.',
        'Độ bền cao cho cả không gian nội thất lẫn ngoài trời.'
      ]
    },
    'ngoai-troi': {
      title: 'Biển trụ chỉ dẫn ngoài trời',
      material: 'Thép mạ kẽm sơn tĩnh điện & Alu',
      img: 'assets/images/bien-ngoai-troi.jpg',
      desc: 'Cột chỉ dẫn monolith đặt tại cổng vào, sân sảnh và khuôn viên rộng của bệnh viện, khu nghỉ dưỡng hay khu đô thị. Kết cấu chịu gió bão và chống oxy hóa bền bỉ.',
      specs: [
        'Khung kết cấu thép mạ kẽm, xử lý sơn tĩnh điện ngoài trời chống UV.',
        'Mặt biển nhôm hoặc alu cao cấp, tùy chọn tích hợp đèn LED chiếu sáng đêm.',
        'Khảo sát nền móng và thi công lắp đặt an toàn trọn gói.'
      ]
    }
  };

  const filterButtons = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.toggle('is-active', b === btn));

      productCards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.hidden = !matches;
      });
    });
  });

  const productModal = document.getElementById('productModal');
  const closeProductModal = document.getElementById('closeProductModal');
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalMaterial = document.getElementById('modalMaterial');
  const modalDesc = document.getElementById('modalDesc');
  const modalSpecs = document.getElementById('modalSpecs');
  const modalQuoteBtn = document.getElementById('modalQuoteBtn');

  function openProductModal(id) {
    const data = productDetails[id];
    if (!data || !productModal) return;
    modalImg.src = data.img;
    modalImg.alt = data.title;
    modalTitle.textContent = data.title;
    modalMaterial.textContent = 'Vật liệu: ' + data.material;
    modalDesc.textContent = data.desc;
    modalSpecs.innerHTML = data.specs.map((s) => `<li>${s}</li>`).join('');
    productModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.hidden = true;
    document.body.style.overflow = '';
  }

  productCards.forEach((card) => {
    card.addEventListener('click', () => openProductModal(card.dataset.id));
  });

  if (closeProductModal) {
    closeProductModal.addEventListener('click', () => closeModal(productModal));
  }
  if (modalQuoteBtn) {
    modalQuoteBtn.addEventListener('click', () => {
      const selectedProduct = modalTitle.textContent;
      closeModal(productModal);
      const notesField = document.getElementById('notes');
      if (notesField && selectedProduct) {
        notesField.value = `Tôi muốn nhận báo giá cho hạng mục: ${selectedProduct}.`;
      }
    });
  }

  /* ---------- 5. Signa Software Modal ---------- */
  const signaModal = document.getElementById('signaModal');
  const openSignaDemoBtn = document.getElementById('openSignaDemoBtn');
  const closeSignaModal = document.getElementById('closeSignaModal');
  const signaDemoRequestBtn = document.getElementById('signaDemoRequestBtn');

  if (openSignaDemoBtn && signaModal) {
    openSignaDemoBtn.addEventListener('click', () => {
      signaModal.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  }
  if (closeSignaModal) {
    closeSignaModal.addEventListener('click', () => closeModal(signaModal));
  }
  if (signaDemoRequestBtn) {
    signaDemoRequestBtn.addEventListener('click', () => {
      closeModal(signaModal);
      const signaCheckbox = document.querySelector('input[name="scope"][value="Phần mềm Signa"]');
      if (signaCheckbox) signaCheckbox.checked = true;
      const notesField = document.getElementById('notes');
      if (notesField && !notesField.value.trim()) {
        notesField.value = 'Tôi muốn đăng ký tư vấn & trải nghiệm demo bộ phần mềm Signa (SignaWay / SignaAsset).';
      }
    });
  }

  // Close modals on backdrop click or Escape key
  [productModal, signaModal].forEach((modal) => {
    if (!modal) return;
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (productModal && !productModal.hidden) closeModal(productModal);
      if (signaModal && !signaModal.hidden) closeModal(signaModal);
    }
  });

  /* ---------- 6. Quote Form Validation & Submission ---------- */
  const quoteForm = document.getElementById('quoteForm');
  const formError = document.getElementById('formError');
  const quoteSuccess = document.getElementById('quoteSuccess');
  const quoteSuccessText = document.getElementById('quoteSuccessText');
  const resetQuoteBtn = document.getElementById('resetQuoteBtn');

  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fullName = document.getElementById('fullName').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const organization = document.getElementById('organization').value.trim();
      const sector = document.getElementById('sector').value;

      if (!fullName || !phone) {
        formError.textContent = 'Vui lòng nhập đầy đủ Họ và tên cùng Số điện thoại để Advtech liên hệ lại.';
        formError.hidden = false;
        return;
      }

      const phoneDigits = phone.replace(/\D/g, '');
      if (phoneDigits.length < 9 || phoneDigits.length > 12) {
        formError.textContent = 'Số điện thoại chưa đúng định dạng (cần 9–11 chữ số).';
        formError.hidden = false;
        return;
      }

      formError.hidden = true;
      const orgLabel = organization ? ` cho ${organization}` : '';
      quoteSuccessText.textContent = `Cảm ơn ${fullName}. Yêu cầu báo giá${orgLabel} (${sector}) đã được ghi nhận — đội ngũ kỹ thuật Advtech sẽ liên hệ qua số ${phone} trong 24 giờ làm việc.`;
      quoteForm.hidden = true;
      quoteSuccess.hidden = false;
    });
  }

  if (resetQuoteBtn && quoteForm && quoteSuccess) {
    resetQuoteBtn.addEventListener('click', () => {
      quoteForm.reset();
      quoteForm.hidden = false;
      quoteSuccess.hidden = true;
    });
  }

  /* ---------- 7. Scroll Reveal Animation ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- 8. Footer Year ---------- */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
