const toggle = document.getElementById('themeToggle');
const page = document.documentElement;

toggle.addEventListener('click', () => {
  const isDark = page.dataset.theme !== 'dark';
  page.dataset.theme = isDark ? 'dark' : 'light';
  toggle.textContent = isDark ? '☀' : '☾';
  toggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  document.querySelector('meta[name="theme-color"]').content = isDark ? '#101522' : '#f3f6fb';
});

const skillButtons = document.querySelectorAll('.tag');

skillButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const details = document.getElementById(button.getAttribute('aria-controls'));
    const willOpen = button.getAttribute('aria-expanded') !== 'true';

    skillButtons.forEach((otherButton) => {
      otherButton.setAttribute('aria-expanded', 'false');
      document.getElementById(otherButton.getAttribute('aria-controls')).hidden = true;
    });

    button.setAttribute('aria-expanded', String(willOpen));
    details.hidden = !willOpen;
  });
});

const copyEmailButton = document.getElementById('copyEmail');
const copyFeedback = document.getElementById('copyFeedback');
const emailAddress = 'abhinavsingh7230@gmail.com';
let feedbackTimer;

copyEmailButton.addEventListener('click', async () => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(emailAddress);
    } else {
      const temporaryInput = document.createElement('textarea');
      temporaryInput.value = emailAddress;
      temporaryInput.setAttribute('readonly', '');
      temporaryInput.style.position = 'fixed';
      temporaryInput.style.opacity = '0';
      document.body.appendChild(temporaryInput);
      temporaryInput.select();
      const copied = document.execCommand('copy');
      temporaryInput.remove();
      if (!copied) throw new Error('Copy command failed');
    }

    copyFeedback.textContent = 'Email copied!';
    copyFeedback.classList.add('visible');
    clearTimeout(feedbackTimer);
    feedbackTimer = setTimeout(() => copyFeedback.classList.remove('visible'), 2200);
  } catch {
    copyFeedback.textContent = 'Unable to copy. Please select the email.';
    copyFeedback.classList.add('visible');
  }
});
