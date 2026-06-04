/* ════════════════════════════════════════
   PORTFOLIO — script.js
════════════════════════════════════════ */

/**
 * showPage(id)
 * Switches the visible page and updates the active nav link.
 * @param {string} id - The page element id ('home' | 'blog' | 'contact')
 */
function showPage(id) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });

  // Show the target page
  const target = document.getElementById(id);
  if (target) target.classList.add('active');

  // Update active state on nav links
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.classList.toggle('active', link.dataset.page === id);
  });

  // Scroll to top on page change
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * handleSubmit()
 * Validates the contact form fields.
 * Highlights empty fields in red, or shows success message on pass.
 */
function handleSubmit() {
  const fname    = document.getElementById('fname');
  const femail   = document.getElementById('femail');
  const fsubject = document.getElementById('fsubject');
  const fmessage = document.getElementById('fmessage');

  const fields = [fname, femail, fsubject, fmessage];
  let isValid = true;

  // Validate — highlight empty fields
  fields.forEach(field => {
    if (!field.value.trim()) {
      field.style.borderColor = 'rgba(255, 80, 80, 0.6)';
      field.style.boxShadow   = '0 0 0 3px rgba(255, 80, 80, 0.08)';
      isValid = false;

      // Reset error style after 2 seconds
      setTimeout(() => {
        field.style.borderColor = '';
        field.style.boxShadow   = '';
      }, 2000);
    }
  });

  if (!isValid) return;

  // Basic email format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(femail.value.trim())) {
    femail.style.borderColor = 'rgba(255, 80, 80, 0.6)';
    femail.style.boxShadow   = '0 0 0 3px rgba(255, 80, 80, 0.08)';
    setTimeout(() => {
      femail.style.borderColor = '';
      femail.style.boxShadow   = '';
    }, 2000);
    return;
  }

  // All good — show success state
  const form    = document.getElementById('contact-form');
  const success = document.getElementById('form-success');

  if (form)    form.style.display    = 'none';
  if (success) success.style.display = 'block';
}

/* ─── Init on DOM ready ─── */
document.addEventListener('DOMContentLoaded', () => {
  // Ensure home page is shown by default
  showPage('home');
});
