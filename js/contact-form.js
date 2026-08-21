/**
 * Contact Form Validation & Submission Handler
 */
export function initContactForm() {
  const form = document.getElementById('contact-form');
  const successState = document.querySelector('.form-success');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = form.querySelector('#name') || form.querySelector('[name="name"]');
    const emailInput = form.querySelector('#email') || form.querySelector('[name="email"]');
    const messageInput = form.querySelector('#message') || form.querySelector('[name="message"]');

    let isValid = true;

    // Reset error styles
    [nameInput, emailInput, messageInput].forEach(input => {
      if (input) input.classList.remove('is-invalid');
    });

    // Validate Name
    if (!nameInput || !nameInput.value.trim()) {
      if (nameInput) nameInput.classList.add('is-invalid');
      isValid = false;
    }

    // Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput || !emailRegex.test(emailInput.value.trim())) {
      if (emailInput) emailInput.classList.add('is-invalid');
      isValid = false;
    }

    // Validate Message
    if (!messageInput || !messageInput.value.trim()) {
      if (messageInput) messageInput.classList.add('is-invalid');
      isValid = false;
    }

    if (isValid) {
      // Hide form, show success message
      form.style.display = 'none';
      if (successState) {
        successState.classList.add('is-visible');
      }
    }
  });
}
