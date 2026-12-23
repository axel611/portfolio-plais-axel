// « Ma façon de travailler », sur l'accueil : un seul exemple ouvert à la fois
(function () {
    const titres = [...document.querySelectorAll('.savoir-titre button')];
    const cote = window.matchMedia('(min-width: 1024px)');

    titres.forEach(btn => btn.addEventListener('click', () => {
        const ouvert = btn.getAttribute('aria-expanded') === 'true';
        // Sur ordinateur l’exemple occupe la colonne de droite : il en reste toujours une ouverte
        if (ouvert && cote.matches) return;
        const avant = btn.getBoundingClientRect().top;
        titres.forEach(b => b.setAttribute('aria-expanded', b === btn && !ouvert));
        // Sur mobile, refermer l’exemple du dessus ne doit pas déplacer le titre touché
        window.scrollBy({ top: btn.getBoundingClientRect().top - avant, behavior: 'instant' });
    }));

    cote.addEventListener('change', () => {
        if (cote.matches && !titres.some(b => b.getAttribute('aria-expanded') === 'true')) titres[0]?.setAttribute('aria-expanded', 'true');
    });
})();
