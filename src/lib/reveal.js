let observer;

// Ref compartido: marca el elemento como visible la primera vez que entra en pantalla.
export const reveal = (element) => {
  observer ??= new IntersectionObserver(
    (entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        target.dataset.visible = "";
        observer.unobserve(target);
      });
    },
    { threshold: 0.15 }
  );
  observer.observe(element);
  return () => observer.unobserve(element);
};
