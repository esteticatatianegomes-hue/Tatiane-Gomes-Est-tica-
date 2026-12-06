/* ============================================================
   MÉTODO SLIM ONE — INTERATIVIDADE DA PÁGINA DE VENDAS
   ============================================================ */
(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', function () {
        var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        /* 1. Scroll Reveal */
        var reveals = document.querySelectorAll('.so-reveal');
        if (!prefersReducedMotion && 'IntersectionObserver' in window) {
            var observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });

            reveals.forEach(function (el) { observer.observe(el); });
        } else {
            reveals.forEach(function (el) { el.classList.add('visible'); });
        }

        /* 2. Parallax discreto na imagem de destaque do Hero */
        var heroImg = document.querySelector('.so-hero-frame img');
        if (heroImg && !prefersReducedMotion) {
            var ticking = false;
            window.addEventListener('scroll', function () {
                if (window.innerWidth < 1024) return;
                if (!ticking) {
                    window.requestAnimationFrame(function () {
                        var offset = Math.min(window.scrollY * 0.08, 36);
                        heroImg.style.transform = 'translateY(' + offset + 'px) scale(1.03)';
                        ticking = false;
                    });
                    ticking = true;
                }
            }, { passive: true });
        }

        /* 3. Linha do tempo interativa das 4 etapas */
        var steps = document.querySelectorAll('.so-step');
        steps.forEach(function (step) {
            step.addEventListener('click', function () {
                steps.forEach(function (s) {
                    s.classList.remove('active');
                    s.setAttribute('aria-pressed', 'false');
                });
                step.classList.add('active');
                step.setAttribute('aria-pressed', 'true');
            });
            step.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    step.click();
                }
            });
        });

        /* 4. Filtro da galeria de resultados (Todos / Femininos / Masculinos) */
        var filterBtns = document.querySelectorAll('.so-filter-btn');
        var resultCards = document.querySelectorAll('.so-result-card');

        filterBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
                var filter = btn.getAttribute('data-filter');
                filterBtns.forEach(function (b) {
                    b.classList.remove('active');
                    b.setAttribute('aria-selected', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-selected', 'true');

                resultCards.forEach(function (card) {
                    var category = card.getAttribute('data-category');
                    if (filter === 'all' || category === filter) {
                        card.classList.remove('is-hidden');
                    } else {
                        card.classList.add('is-hidden');
                    }
                });
            });
        });

        /* 5. Lightbox de ampliação dos resultados */
        var lightbox = document.getElementById('so-lightbox');
        var lightboxImg = document.getElementById('so-lightbox-img');
        var lightboxCaption = document.getElementById('so-lightbox-caption');
        var lightboxClose = document.getElementById('so-lightbox-close');

        function closeLightbox() {
            if (!lightbox) return;
            lightbox.classList.remove('open');
            lightbox.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        }

        resultCards.forEach(function (card) {
            card.addEventListener('click', function () {
                if (!lightbox || !lightboxImg) return;
                var img = card.querySelector('img');
                var region = card.querySelector('.so-result-region');
                if (!img) return;
                lightboxImg.src = img.getAttribute('src');
                lightboxImg.alt = img.getAttribute('alt') || 'Resultado real Método Slim One';
                if (lightboxCaption && region) {
                    lightboxCaption.textContent = region.textContent;
                }
                lightbox.classList.add('open');
                lightbox.setAttribute('aria-hidden', 'false');
                document.body.style.overflow = 'hidden';
            });
            card.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    card.click();
                }
            });
        });

        if (lightboxClose) {
            lightboxClose.addEventListener('click', closeLightbox);
        }
        if (lightbox) {
            lightbox.addEventListener('click', function (e) {
                if (e.target === lightbox) closeLightbox();
            });
        }
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') closeLightbox();
        });

        /* 6. Accordion dos 6 Módulos */
        var moduleCards = document.querySelectorAll('.so-module-card');
        moduleCards.forEach(function (card) {
            var trigger = card.querySelector('.so-module-trigger');
            var panel = card.querySelector('.so-module-panel');
            if (!trigger || !panel) return;

            if (card.classList.contains('open')) {
                panel.style.maxHeight = panel.scrollHeight + 'px';
            }

            trigger.addEventListener('click', function () {
                var isOpen = card.classList.contains('open');
                card.classList.toggle('open', !isOpen);
                trigger.setAttribute('aria-expanded', String(!isOpen));
                panel.style.maxHeight = !isOpen ? panel.scrollHeight + 'px' : null;
            });
        });

        /* 7. Accordion de Perguntas Frequentes (FAQ) */
        var faqItems = document.querySelectorAll('.so-faq-item');
        faqItems.forEach(function (item) {
            var btn = item.querySelector('.so-faq-btn');
            var panel = item.querySelector('.so-faq-panel');
            if (!btn || !panel) return;

            btn.addEventListener('click', function () {
                var isOpen = item.classList.contains('open');
                faqItems.forEach(function (other) {
                    other.classList.remove('open');
                    var otherBtn = other.querySelector('.so-faq-btn');
                    var otherPanel = other.querySelector('.so-faq-panel');
                    if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
                    if (otherPanel) otherPanel.style.maxHeight = null;
                });
                if (!isOpen) {
                    item.classList.add('open');
                    btn.setAttribute('aria-expanded', 'true');
                    panel.style.maxHeight = panel.scrollHeight + 'px';
                }
            });
        });
    });
})();
