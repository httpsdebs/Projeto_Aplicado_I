const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const visible = new Set();
let frame;
function project() {
  frame = 0;
  const depths = [...visible].map(node => {
    const rect = node.parentElement.getBoundingClientRect();
    const center = rect.top + node.offsetTop + node.offsetHeight / 2;
    return [node, Math.min(1,Math.max(0,(center / innerHeight - .42) * 1.7))];
  });
  for (const [node, progress] of depths) {
    const distance = 150 + 25 * (node.dataset.layer % 3);
    node.style.setProperty('--z', -distance * progress + 'px');
    node.style.setProperty('--pitch', 7 * progress + 'deg');
  }
}
function queue() {
  if (document.hidden || reduced.matches || !visible.size) {
    cancelAnimationFrame(frame);
    frame = 0;
  } else if (!frame) frame = requestAnimationFrame(project);
}
const observer = new IntersectionObserver(entries => {
  for (const {isIntersecting, target} of entries) {
    if (isIntersecting) {
      visible.add(target);
      if (target.matches('pre,.chart')) target.classList.add('expose');
    } else visible.delete(target);
  }
  queue();
});
document.querySelectorAll('article,pre,.chart').forEach((node, index) => {
  node.dataset.layer=index;
  observer.observe(node);
});
window.addEventListener('scroll', queue, {passive:true});
window.addEventListener('resize', queue);
document.addEventListener('visibilitychange', queue);
reduced.addEventListener('change', queue);
