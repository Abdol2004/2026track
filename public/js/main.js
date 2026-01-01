// Flash message auto-hide
document.addEventListener('DOMContentLoaded', () => {
  const flashMessages = document.querySelectorAll('.flash-message');
  flashMessages.forEach(msg => {
    setTimeout(() => {
      msg.style.animation = 'slideOut 0.3s ease forwards';
      setTimeout(() => msg.remove(), 300);
    }, 4000);
  });
});

// Add slideOut animation
const style = document.createElement('style');
style.textContent = `
  @keyframes slideOut {
    from {
      transform: translateY(0);
      opacity: 1;
    }
    to {
      transform: translateY(-20px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Modal functions
function openAddIncomeModal() {
  document.getElementById('addIncomeModal').style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeAddIncomeModal() {
  document.getElementById('addIncomeModal').style.display = 'none';
  document.body.style.overflow = 'auto';
}

// Close modal on outside click
window.addEventListener('click', (e) => {
  const modals = document.querySelectorAll('.modal');
  modals.forEach(modal => {
    if (e.target === modal) {
      modal.style.display = 'none';
      document.body.style.overflow = 'auto';
    }
  });
});

// Prevent form submission when enter is pressed in text inputs (except textareas)
document.addEventListener('keypress', (e) => {
  if (e.target.tagName === 'INPUT' && e.key === 'Enter' && e.target.type !== 'submit') {
    e.preventDefault();
  }
});

// Add touch feedback for mobile
document.addEventListener('touchstart', () => {}, { passive: true });

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// XP Bar animation on load
window.addEventListener('load', () => {
  const xpProgress = document.querySelector('.xp-progress');
  if (xpProgress) {
    const targetWidth = xpProgress.style.width;
    xpProgress.style.width = '0%';
    setTimeout(() => {
      xpProgress.style.width = targetWidth;
    }, 100);
  }
});