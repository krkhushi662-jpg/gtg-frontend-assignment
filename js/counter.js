document.querySelectorAll(".stat span").forEach(counter => {
  const target = +counter.dataset.target;
  let count = 0;

  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      const interval = setInterval(() => {
        count++;
        counter.textContent = count;
        if (count === target) clearInterval(interval);
      }, 20);
      observer.disconnect();
    }
  });

  observer.observe(counter);
});
