// Inicializa AOS (Animate On Scroll): anima las secciones con data-aos al entrar en pantalla
AOS.init({
    duration: 700,       // duración de cada animación (ms)
    easing: 'ease-out-cubic',
    once: true,          // anima una sola vez, no cada vez que se vuelve a pasar
    offset: 60,          // empieza cuando la sección asoma 60px
    // Respeta la preferencia del sistema de reducir el movimiento
    disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches
});
