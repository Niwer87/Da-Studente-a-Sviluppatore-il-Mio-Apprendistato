// Script TypeScript per miglioramenti interattivi

interface ScrollPositionTracker {
    current: string;
}

document.addEventListener('DOMContentLoaded', (): void => {
    // Smooth scroll per i link di navigazione
    const navLinks: NodeListOf<HTMLAnchorElement> = document.querySelectorAll('.nav-list a');
    
    navLinks.forEach((link: HTMLAnchorElement) => {
        link.addEventListener('click', (e: MouseEvent) => {
            const href: string | null = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const target: Element | null = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Effetto di fade-in per le sezioni quando scrollano in vista
    const sections: NodeListOf<HTMLElement> = document.querySelectorAll('.section');
    const observerOptions: IntersectionObserverInit = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer: IntersectionObserver = new IntersectionObserver((entries: IntersectionObserverEntry[]) => {
        entries.forEach((entry: IntersectionObserverEntry) => {
            if (entry.isIntersecting) {
                (entry.target as HTMLElement).style.opacity = '1';
                (entry.target as HTMLElement).style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    sections.forEach((section: HTMLElement) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // Evidenzia il link di navigazione attivo mentre scrolli
    window.addEventListener('scroll', (): void => {
        let current: string = '';
        sections.forEach((section: HTMLElement) => {
            const sectionTop: number = section.offsetTop;
            const sectionHeight: number = section.clientHeight;
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id') || '';
            }
        });

        navLinks.forEach((link: HTMLAnchorElement) => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
});

// Aggiungi effetto di parallax leggero all'header
window.addEventListener('scroll', (): void => {
    const header: HTMLElement | null = document.querySelector('.header');
    if (header) {
        const scrollPosition: number = window.scrollY;
        header.style.backgroundPosition = `0 ${scrollPosition * 0.5}px`;
    }
});
