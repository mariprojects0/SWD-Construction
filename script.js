const menuButton = document.querySelector('.menu-button');
const mainNav = document.getElementById('main-nav');

if (menuButton && mainNav) {
  menuButton.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  mainNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      mainNav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    }
  });
}

document.querySelectorAll('[data-year]').forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const bidForm = document.getElementById('bid-form');
if (bidForm) {
  bidForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(bidForm);
    const body = [...data].map(([key, value]) => `${key}: ${value}`).join('\n');
    const subject = encodeURIComponent(`Bid request from ${data.get('Name') || 'website'}`);
    window.location.href = `mailto:humberto@swd-construction.com?subject=${subject}&body=${encodeURIComponent(body)}`;
  });
}

const filterButtons = document.querySelectorAll('[data-filter]');
const projectCards = document.querySelectorAll('#project-grid [data-category]');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => {
      item.setAttribute('aria-pressed', String(item === button));
    });

    projectCards.forEach((card) => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  });
});
