const filterBtns = document.querySelectorAll('.filter-btn');
const sections = document.querySelectorAll('.product-section');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      sections.forEach(sec => {
        sec.style.display = (filter === 'all' || sec.dataset.category === filter) ? 'block' : 'none';
      });
    });
});