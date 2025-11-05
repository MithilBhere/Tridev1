// Simple UI interactions for Tridev site (modal, forms)
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('modal');
    const openBtns = [document.getElementById('openInquiry'), document.getElementById('openInquiryTop'), document.getElementById('heroInquiry')];
    const closeBtn = document.getElementById('closeModal');
    const cancelBtn = document.getElementById('cancelModal');
    const inquiryForm = document.getElementById('inquiryForm');
    const formStatus = document.getElementById('formStatus');
  
    openBtns.forEach(b => {
      if (!b) return;
      b.addEventListener('click', (e) => {
        e.preventDefault();
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        // focus first input
        const first = modal.querySelector('input, textarea, select');
        if (first) first.focus();
      });
    });
  
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (cancelBtn) cancelBtn.addEventListener('click', closeModal);
  
    function closeModal(e) {
      e && e.preventDefault();
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    }
  
    // click outside to close
    window.addEventListener('click', (ev) => {
      if (ev.target === modal) closeModal();
    });
  
    // ESC key
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') closeModal();
    });
  
    // Fake submission (replace with real AJAX)
    if (inquiryForm) {
      inquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = new FormData(inquiryForm);
        const name = data.get('name') || '';
        formStatus.style.color = 'lightgreen';
        formStatus.textContent = `Thanks ${name.split(' ')[0] || ''}! Inquiry received — we will contact you within one business day.`;
  
        // Simulate sending
        setTimeout(() => {
          inquiryForm.reset();
          closeModal();
          formStatus.textContent = '';
        }, 1600);
      });
    }
  });
  