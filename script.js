// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.2)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
});

// Menu mobile : ouvrir / fermer (dynamique)
function openMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const overlay = document.getElementById('navOverlay');
    if (hamburger && navMenu) {
        hamburger.classList.add('active');
        hamburger.setAttribute('aria-expanded', 'true');
        hamburger.setAttribute('aria-label', 'Fermer le menu');
        navMenu.classList.add('active');
        if (overlay) {
            overlay.classList.add('is-open');
            overlay.setAttribute('aria-hidden', 'false');
        }
        document.body.style.overflow = 'hidden';
    }
}

function closeMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const overlay = document.getElementById('navOverlay');
    if (hamburger && navMenu) {
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.setAttribute('aria-label', 'Ouvrir le menu');
        navMenu.classList.remove('active');
        if (overlay) {
            overlay.classList.remove('is-open');
            overlay.setAttribute('aria-hidden', 'true');
        }
        document.body.style.overflow = '';
    }
}

function toggleMenu() {
    const navMenu = document.getElementById('navMenu');
    if (navMenu && navMenu.classList.contains('active')) {
        closeMenu();
    } else {
        openMenu();
    }
}

// Menu mobile : gestionnaire hamburger et fermeture gérés dans index.html (script inline)
// closeMenu() et openMenu() restent utilisées par resize et par d'autres pages si besoin
document.addEventListener('DOMContentLoaded', function() {
    const navMenu = document.getElementById('navMenu');
    const overlay = document.getElementById('navOverlay');

    if (overlay) {
        overlay.addEventListener('click', closeMenu);
    }
    if (navMenu) {
        navMenu.addEventListener('click', function(e) {
            if (e.target.closest('a')) closeMenu();
        });
    }
});

// Fermer en cliquant en dehors (sur l’overlay déjà géré ci‑dessus)
document.addEventListener('click', function(event) {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    if (hamburger && navMenu &&
        !hamburger.contains(event.target) &&
        !navMenu.contains(event.target) &&
        navMenu.classList.contains('active')) {
        closeMenu();
    }
});

// Fermer au redimensionnement (passage en desktop)
window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        closeMenu();
    }
});

// Touch event optimizations for mobile stability
document.addEventListener('touchstart', function() {}, { passive: true });
document.addEventListener('touchmove', function() {}, { passive: true });

// serviceDetails est défini dans index.html (contenu complet des modales).

// Validation du formulaire REJOIGNEZ-NOUS
document.addEventListener('DOMContentLoaded', function() {
    const joinForm = document.querySelector('#rejoignez-nous form');
    if (joinForm) {
        joinForm.addEventListener('submit', function(e) {
            const nom = document.getElementById('join-nom').value.trim();
            const email = document.getElementById('join-email').value.trim();
            const montant = document.getElementById('join-montant').value.trim();

            if (!nom || !email || !montant) {
                e.preventDefault();
                alert('Veuillez remplir tous les champs obligatoires (nom, email, montant).');
                return false;
            }

            // Validation email basique
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                e.preventDefault();
                alert('Veuillez entrer une adresse email valide.');
                return false;
            }

            // Validation montant (suppression des espaces et vérification numérique)
            const montantNettoye = montant.replace(/\s/g, '');
            if (isNaN(montantNettoye) || parseFloat(montantNettoye) <= 0) {
                e.preventDefault();
                alert('Veuillez entrer un montant valide (chiffres uniquement).');
                return false;
            }

            // Succès - continuer vers demande-credit.html
            alert('Merci ' + nom + '! Votre demande a été soumise. Nous vous contacterons bientôt.');
        });
    }
});

// Gestion des modales de service (ouverture gérée dans index.html pour éviter double mouvement)
document.addEventListener('DOMContentLoaded', function() {
    const serviceModal = document.getElementById('serviceModal');
    const modalClose = document.querySelector('.modal-close');

    // Fonction pour fermer la modale
    function closeServiceModal() {
        if (!serviceModal) return;

        serviceModal.classList.remove('open');
        document.body.style.overflow = '';

        // Retour du focus à l'élément qui a ouvert la modale
        const focusedElement = document.activeElement;
        if (focusedElement && focusedElement.closest('.service-modal')) {
            // Remettre le focus sur le dernier élément focusable hors modale
            const focusableElements = document.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
            const lastFocusable = Array.from(focusableElements).filter(el => !el.closest('.service-modal')).pop();
            if (lastFocusable) lastFocusable.focus();
        }
    }

    // Gestionnaires d'événements pour fermer la modale
    if (modalClose) {
        modalClose.addEventListener('click', closeServiceModal);
    }


    if (serviceModal) {
        // Fermeture en cliquant sur le fond
        serviceModal.addEventListener('click', function(e) {
            if (e.target === serviceModal) {
                closeServiceModal();
            }
        });

        // Fermeture avec la touche Échap
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && serviceModal.classList.contains('open')) {
                closeServiceModal();
            }
        });
    }

    // Gestion spéciale pour mobile - prévention du scroll accidentel et swipe to close
    if ('ontouchstart' in window) {
        let touchStartY = 0;
        let touchStartTime = 0;

        serviceModal.addEventListener('touchstart', function(e) {
            touchStartY = e.touches[0].clientY;
            touchStartTime = Date.now();
        }, { passive: true });

        serviceModal.addEventListener('touchmove', function(e) {
            const touchY = e.touches[0].clientY;
            const modalContent = e.target.closest('.modal-content');

            // Permettre le scroll seulement dans le contenu de la modale
            if (!modalContent) {
                e.preventDefault();
            }
        }, { passive: false });

        // Swipe to close functionality
        let swipeStartY = 0;
        let swipeInProgress = false;

        serviceModal.addEventListener('touchstart', function(e) {
            if (e.target.closest('.modal-content')) {
                swipeStartY = e.touches[0].clientY;
                swipeInProgress = true;
            }
        }, { passive: true });

        serviceModal.addEventListener('touchmove', function(e) {
            if (!swipeInProgress) return;

            const currentY = e.touches[0].clientY;
            const deltaY = currentY - swipeStartY;

            // Only allow downward swipe from top of modal
            if (deltaY > 0 && e.target.closest('.modal-content')) {
                const modalContent = serviceModal.querySelector('.modal-content');
                if (modalContent) {
                    const progress = Math.min(deltaY / 200, 1); // Max 200px swipe
                    modalContent.style.transform = `translateY(${progress * 50}px)`;
                    modalContent.style.transition = 'none';
                }
            }
        }, { passive: true });

        serviceModal.addEventListener('touchend', function(e) {
            if (!swipeInProgress) return;

            const endY = e.changedTouches[0].clientY;
            const deltaY = endY - swipeStartY;

            swipeInProgress = false;

            const modalContent = serviceModal.querySelector('.modal-content');
            if (modalContent) {
                modalContent.style.transition = 'transform 0.3s ease-out';

                // If swiped down more than 100px, close modal
                if (deltaY > 100) {
                    closeServiceModal();
                } else {
                    modalContent.style.transform = 'translateY(0)';
                }
            }
        });
    }
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.valor-card, .servico-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});
