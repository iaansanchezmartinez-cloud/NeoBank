document.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('.faq-q').addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-a').style.display = 'none';
        i.querySelector('.faq-chevron').textContent = '▼';
      });
      if (!isOpen) {
        item.classList.add('open');
        item.querySelector('.faq-a').style.display = 'block';
        item.querySelector('.faq-chevron').textContent = '▲';
      }
    });
  });

  // Stars
  const stars = document.querySelectorAll('.star');
  stars.forEach((star, i) => {
    star.addEventListener('click', () => {
      stars.forEach((s, j) => s.classList.toggle('active', j <= i));
    });
    star.addEventListener('mouseover', () => {
      stars.forEach((s, j) => s.classList.toggle('hover', j <= i));
    });
    star.addEventListener('mouseout', () => {
      stars.forEach(s => s.classList.remove('hover'));
    });
  });
