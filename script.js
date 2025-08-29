// DONNÉES DES PRODUITS
        const products = [
            {
                id: 1,
                name: "Smartphone Pro Max",
                price: 450000,
                category: "smartphone",
                image: "./assets/Smartphone Pro Max.jpeg",
                description: "Un smartphone haut de gamme avec un appareil photo exceptionnel."
            },
            {
                id: 2,
                name: "Ultrabook Léger",
                price: 150000,
                category: "laptop",
                image: "./assets/Ultrabook Léger.jpeg",
                description: "Ordinateur portable ultra-fin et performant pour le travail et les loisirs."
            },
            {
                id: 3,
                name: "Tablette Android",
                price: 10000,
                category: "tablet",
                image: "./assets/tablette android.jpeg",
                description: "Tablette polyvalente pour toute la famille."
            },
            {
                id: 4,
                name: "Écouteurs Sans Fil",
                price: 15000,
                category: "accessory",
                image: "./assets/casque sans fil.jpeg",
                description: "Écouteurs sans fil avec une qualité sonore exceptionnelle."
            },
            {
                id: 5,
                name: "Smartphone Économique",
                price: 180000,
                category: "smartphone",
                image: "./assets/camon40.jpeg",
                description: "Smartphone abordable avec toutes les fonctionnalités essentielles."
            },
            {
                id: 6,
                name: "Ordinateur Gaming",
                price: 200000,
                category: "laptop",
                image: "./assets/ordi gam.jpeg",
                description: "Ordinateur portable conçu pour les joueurs exigeants."
            },
            {
                id: 7,
                name: "Tablette Premium",
                price: 130000,
                category: "tablet",
                image: "./assets/tabette premuin.jpeg",
                description: "Tablette haut de gamme pour les professionnels créatifs."
            },
            {
                id: 8,
                name: "Chargeur Rapide",
                price: 1000,
                category: "accessory",
                image: "./assets/chargeurR.jpeg",
                description: "Chargeur rapide compatible avec la plupart des appareils."
            },
            {
                id: 9,
                name: "OTG-c",
                price: 155000,
                category: "accessory",
                image: "./assets/OTG-C.jpeg",
                description: "Chargeur rapide compatible avec la plupart des appareils."
            },
            {
                id: 10,
                name: "Écouteurs à fil",
                price: 10000,
                category: "accessory",
                image: "./assets/casque.jpeg",
                description: "Écouteurs sans fil avec une qualité sonore exceptionnelle."
            }
        ];

        // ÉLÉMENTS DU DOM
        const pages = document.querySelectorAll('.page');
        const navLinks = document.querySelectorAll('.nav-link');
        const pageLinks = document.querySelectorAll('[data-page]');
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        const navMenu = document.querySelector('.nav-menu');
        const featuredProductsGrid = document.getElementById('featured-products');
        const catalogProductsGrid = document.getElementById('catalog-products');
        const productGallery = document.getElementById('product-gallery');
        const categoryFilter = document.getElementById('category-filter');
        const priceFilter = document.getElementById('price-filter');
        const cartBtn = document.getElementById('cart-btn');
        const cartModal = document.getElementById('cart-modal');
        const closeModalBtn = document.querySelector('.close-modal');
        const cartItemsContainer = document.getElementById('cart-items');
        const cartCount = document.getElementById('cart-count');
        const cartTotalPrice = document.getElementById('cart-total-price');
        const checkoutBtn = document.getElementById('checkout-btn');
        const contactForm = document.getElementById('contact-form');
        const testimonialsSlider = document.getElementById('testimonials-slider');
        const testimonialDots = document.querySelectorAll('.testimonial-dot');

        // PANIER
        let cart = JSON.parse(localStorage.getItem('cart')) || [];

        // CHANGEMENT DE PAGE
        function showPage(pageId) {
            pages.forEach(page => {
                page.classList.remove('active');
            });
            document.getElementById(pageId).classList.add('active');

            // Mettre à jour les liens de navigation actifs
            navLinks.forEach(link => {
                if (link.getAttribute('data-page') === pageId) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            });

            // Fermer le menu mobile si ouvert
            navMenu.classList.remove('active');
        }

        // GESTION DU MENU MOBILE
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        // GÉNÉRER LES PRODUITS
        function generateProductCard(product) {
            return `
                <div class="product-card" data-category="${product.category}" data-price="${product.price}">
                    <img src="${product.image}" alt="${product.name}" class="product-img">
                    <div class="product-info">
                        <h3 class="product-title">${product.name}</h3>
                        <p class="product-description">${product.description}</p>
                        <p class="product-price">${product.price.toFixed(2)} FCFA</p>
                        <button class="btn add-to-cart" data-id="${product.id}">Ajouter au panier</button>
                    </div>
                </div>
            `;
        }

        // GÉNÉRER LA GALERIE
        // GÉNÉRER LA GALERIE (version corrigée)
        function generateGalleryItem(product) {
            return `
        <div class="gallery-item">
            <img src="${product.image}" alt="${product.name}" class="gallery-img">
            <div class="gallery-overlay">
                <h3 class="gallery-title">${product.name}</h3>
            </div>
        </div>
    `;
        }

        // CHARGER LES PRODUITS SUR LA PAGE D'ACCUEIL
        function loadFeaturedProducts() {
            // Afficher 4 produits aléatoires
            const shuffled = [...products].sort(() => 0.5 - Math.random());
            const selected = shuffled.slice(0, 4);

            featuredProductsGrid.innerHTML = selected.map(product =>
                generateProductCard(product)
            ).join('');

            // Ajouter les événements aux boutons
            attachAddToCartEvents();
        }

        // CHARGER TOUS LES PRODUITS SUR LA PAGE CATALOGUE
        function loadCatalogProducts() {
            catalogProductsGrid.innerHTML = products.map(product =>
                generateProductCard(product)
            ).join('');

            // Ajouter les événements aux boutons
            attachAddToCartEvents();
        }

        // CHARGER LA GALERIE
        function loadGallery() {
            productGallery.innerHTML = products.map(product =>
                generateGalleryItem(product)
            ).join('');
        }

        // FILTRER LES PRODUITS
        function filterProducts() {
            const categoryValue = categoryFilter.value;
            const priceValue = priceFilter.value;

            const productCards = catalogProductsGrid.querySelectorAll('.product-card');

            productCards.forEach(card => {
                const category = card.getAttribute('data-category');
                const price = parseFloat(card.getAttribute('data-price'));

                let categoryMatch = categoryValue === 'all' || category === categoryValue;
                let priceMatch = true;

                if (priceValue !== 'all') {
                    if (priceValue === '0-5000') {
                        priceMatch = price < 5000;
                    } else if (priceValue === '5000-30000') {
                        priceMatch = price >= 5000 && price <= 30000;
                    } else if (priceValue === '30000-50000') {
                        priceMatch = price >= 30000 && price <= 50000;
                    } else if (priceValue === '50000+') {
                        priceMatch = price > 50000;
                    }
                }

                if (categoryMatch && priceMatch) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        }

        // AJOUTER AU PANIER
        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            const existingItem = cart.find(item => item.id === productId);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity: 1
                });
            }

            // Mettre à jour le localStorage
            localStorage.setItem('cart', JSON.stringify(cart));

            // Mettre à jour le compteur du panier
            updateCartCount();

            // Afficher une notification
            showNotification(`${product.name} a été ajouté au panier!`);
        }

        // METTRE À JOUR LE COMPTEUR DU PANIER
        function updateCartCount() {
            const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
            cartCount.textContent = totalItems;
        }

        // AFFICHER UNE NOTIFICATION
        function showNotification(message) {
            const notification = document.createElement('div');
            notification.textContent = message;
            notification.style.position = 'fixed';
            notification.style.bottom = '20px';
            notification.style.right = '20px';
            notification.style.backgroundColor = 'var(--success-color)';
            notification.style.color = 'white';
            notification.style.padding = '10px 20px';
            notification.style.borderRadius = '4px';
            notification.style.boxShadow = 'var(--shadow)';
            notification.style.zIndex = '2000';

            document.body.appendChild(notification);

            setTimeout(() => {
                notification.style.opacity = '0';
                notification.style.transition = 'opacity 0.5s';
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 500);
            }, 3000);
        }

        // ATTACHER LES ÉVÉNEMENTS AUX BOUTONS "AJOUTER AU PANIER"
        function attachAddToCartEvents() {
            const addToCartButtons = document.querySelectorAll('.add-to-cart');
            addToCartButtons.forEach(button => {
                button.addEventListener('click', (e) => {
                    const productId = parseInt(e.target.getAttribute('data-id'));
                    addToCart(productId);
                });
            });
        }

        // AFFICHER LE PANIER
        function showCart() {
            cartItemsContainer.innerHTML = '';

            if (cart.length === 0) {
                cartItemsContainer.innerHTML = '<p class="empty-cart">Votre panier est vide.</p>';
                cartTotalPrice.textContent = '0.00';
                return;
            }

            let total = 0;

            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;

                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                cartItem.innerHTML = `
                    <div class="cart-item-info">
                        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                        <div>
                            <h4>${item.name}</h4>
                            <p>${item.price.toFixed(2)} FCFA</p>
                        </div>
                    </div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn increase" data-id="${item.id}">+</button>
                    </div>
                `;

                cartItemsContainer.appendChild(cartItem);
            });

            cartTotalPrice.textContent = total.toFixed(2);

            // Ajouter les événements aux boutons de quantité
            const decreaseButtons = document.querySelectorAll('.decrease');
            const increaseButtons = document.querySelectorAll('.increase');

            decreaseButtons.forEach(button => {
                button.addEventListener('click', (e) => {
                    const id = parseInt(e.target.getAttribute('data-id'));
                    updateQuantity(id, -1);
                });
            });

            increaseButtons.forEach(button => {
                button.addEventListener('click', (e) => {
                    const id = parseInt(e.target.getAttribute('data-id'));
                    updateQuantity(id, 1);
                });
            });
        }

        // METTRE À JOUR LA QUANTITÉ D'UN ARTICLE
        function updateQuantity(productId, change) {
            const item = cart.find(item => item.id === productId);

            if (item) {
                item.quantity += change;

                if (item.quantity <= 0) {
                    cart = cart.filter(i => i.id !== productId);
                }

                // Mettre à jour le localStorage
                localStorage.setItem('cart', JSON.stringify(cart));

                // Mettre à jour le compteur du panier
                updateCartCount();

                // Mettre à jour l'affichage du panier
                showCart();
            }
        }

        // TRAITEMENT DU FORMULAIRE DE CONTACT
        function handleContactForm(e) {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;

            // Simulation d'envoi (en réalité, on enverrait les données à un serveur)
            console.log('Formulaire soumis:', { name, email, subject, message });

            // Afficher un message de confirmation
            showNotification('Votre message a été envoyé avec succès!');

            // Réinitialiser le formulaire
            contactForm.reset();
        }

        // INITIALISATION
        function init() {
            // Charger les produits
            loadFeaturedProducts();
            loadCatalogProducts();
            loadGallery();

            // Mettre à jour le compteur du panier
            updateCartCount();

            // Événements de navigation
            pageLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const pageId = link.getAttribute('data-page');
                    showPage(pageId);

                    // Si on navigue vers le catalogue, appliquer les filtres
                    if (pageId === 'catalog') {
                        setTimeout(filterProducts, 100);
                    }
                });
            });

            // Filtres de produits
            categoryFilter.addEventListener('change', filterProducts);
            priceFilter.addEventListener('change', filterProducts);

            // Panier
            cartBtn.addEventListener('click', (e) => {
                e.preventDefault();
                showCart();
                cartModal.classList.add('active');
            });

            closeModalBtn.addEventListener('click', () => {
                cartModal.classList.remove('active');
            });

            checkoutBtn.addEventListener('click', () => {
                if (cart.length > 0) {
                    alert('Merci pour votre commande!');
                    cart = [];
                    localStorage.removeItem('cart');
                    updateCartCount();
                    showCart();
                    cartModal.classList.remove('active');
                } else {
                    alert('Votre panier est vide!');
                }
            });

            // Formulaire de contact
            contactForm.addEventListener('submit', handleContactForm);

            // Fermer le modal en cliquant à l'extérieur
            window.addEventListener('click', (e) => {
                if (e.target === cartModal) {
                    cartModal.classList.remove('active');
                }
            });
        }

        // DÉMARRER L'APPLICATION
        document.addEventListener('DOMContentLoaded', init);