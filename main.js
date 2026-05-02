
        // Mobile Menu Toggle
        const menuIcon = document.getElementById('menu');
        const navMenu = document.querySelector('.nav1');
        
        if (menuIcon && navMenu) {
            menuIcon.addEventListener('click', function() {
                navMenu.classList.toggle('active');
                // Change icon between menu and close
                if (navMenu.classList.contains('active')) {
                    menuIcon.classList.remove('bx-menu');
                    menuIcon.classList.add('bx-x');
                } else {
                    menuIcon.classList.remove('bx-x');
                    menuIcon.classList.add('bx-menu');
                }
            });
        }

        // Close mobile menu when clicking on a nav link
        const navLinks = document.querySelectorAll('.nav-menu li a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768 && navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    menuIcon.classList.remove('bx-x');
                    menuIcon.classList.add('bx-menu');
                }
            });
        });

        // Login Button Alert
        const loginBtn = document.getElementById('loginBtn');
        if (loginBtn) {
            loginBtn.addEventListener('click', () => {
                alert('Welcome to Game Saga!\nLogin feature coming soon.');
            });
        }

        // Search Functionality
        const searchBtn = document.getElementById('searchBtn');
        const searchInput = document.getElementById('searchInput');
        const gameGrid = document.getElementById('gameGrid');
        const allGridItems = document.querySelectorAll('.grid-item');

        function searchGames() {
            const searchTerm = searchInput.value.toLowerCase().trim();
            
            if (searchTerm === '') {
                // Show all games if search is empty
                allGridItems.forEach(item => {
                    item.style.display = '';
                });
                return;
            }
            
            let foundCount = 0;
            allGridItems.forEach(item => {
                const gameName = item.querySelector('span').textContent.toLowerCase();
                const gameSize = item.querySelectorAll('span')[1].textContent.toLowerCase();
                
                if (gameName.includes(searchTerm) || gameSize.includes(searchTerm)) {
                    item.style.display = '';
                    foundCount++;
                    // Add highlight effect
                    item.style.animation = 'none';
                    setTimeout(() => {
                        item.style.animation = '';
                    }, 10);
                } else {
                    item.style.display = 'none';
                }
            });
            
            // Show search result message
            if (foundCount === 0) {
                let noResultMsg = document.querySelector('.no-result-msg');
                if (!noResultMsg) {
                    noResultMsg = document.createElement('div');
                    noResultMsg.className = 'no-result-msg';
                    noResultMsg.style.textAlign = 'center';
                    noResultMsg.style.color = '#ff8e53';
                    noResultMsg.style.fontSize = '24px';
                    noResultMsg.style.padding = '50px';
                    noResultMsg.style.gridColumn = '1/-1';
                    gameGrid.appendChild(noResultMsg);
                }
                noResultMsg.textContent = `🔍 No games found for "${searchTerm}"`;
                noResultMsg.style.display = 'block';
            } else {
                const noResultMsg = document.querySelector('.no-result-msg');
                if (noResultMsg) {
                    noResultMsg.style.display = 'none';
                }
            }
        }

        if (searchBtn) {
            searchBtn.addEventListener('click', (e) => {
                e.preventDefault();
                searchGames();
            });
        }

        if (searchInput) {
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    searchGames();
                }
            });
        }

        // Rating System - Make stars clickable
        const allRatings = document.querySelectorAll('.rating');
        
        allRatings.forEach((rating, index) => {
            const stars = rating.querySelectorAll('i');
            
            stars.forEach((star, starIndex) => {
                star.style.cursor = 'pointer';
                
                star.addEventListener('click', function() {
                    const starClass = this.className;
                    const ratingValue = starIndex + 1;
                    
                    // Reset all stars in this rating
                    stars.forEach((s, i) => {
                        if (i < ratingValue) {
                            if (s.classList.contains('bx-star')) {
                                s.classList.remove('bx-star');
                                s.classList.add('bxs-star');
                            } else if (s.classList.contains('bxs-star-half')) {
                                s.classList.remove('bxs-star-half');
                                s.classList.add('bxs-star');
                            } else if (!s.classList.contains('bxs-star')) {
                                s.classList.remove('bx-star');
                                s.classList.add('bxs-star');
                            }
                        } else {
                            if (s.classList.contains('bxs-star')) {
                                s.classList.remove('bxs-star');
                                s.classList.add('bx-star');
                            } else if (s.classList.contains('bxs-star-half')) {
                                s.classList.remove('bxs-star-half');
                                s.classList.add('bx-star');
                            }
                        }
                    });
                    
                    // Save rating to localStorage
                    const gameName = rating.parentElement.querySelector('span').textContent;
                    localStorage.setItem(`rating_${gameName}`, ratingValue);
                    
                    // Show toast notification
                    showToast(`⭐ Rated ${ratingValue} stars for ${gameName}`);
                });
                
                // Hover effect for stars
                star.addEventListener('mouseenter', function() {
                    const currentIndex = Array.from(stars).indexOf(this);
                    stars.forEach((s, i) => {
                        if (i <= currentIndex) {
                            s.style.transform = 'scale(1.2)';
                        }
                    });
                });
                
                star.addEventListener('mouseleave', function() {
                    stars.forEach(s => {
                        s.style.transform = 'scale(1)';
                    });
                });
            });
            
            // Load saved ratings from localStorage
            const gameName = rating.parentElement.querySelector('span').textContent;
            const savedRating = localStorage.getItem(`rating_${gameName}`);
            if (savedRating) {
                stars.forEach((s, i) => {
                    if (i < parseInt(savedRating)) {
                        if (s.classList.contains('bx-star')) {
                            s.classList.remove('bx-star');
                            s.classList.add('bxs-star');
                        }
                    }
                });
            }
        });

        // Toast Notification Function
        function showToast(message) {
            let toast = document.querySelector('.toast-notification');
            if (!toast) {
                toast = document.createElement('div');
                toast.className = 'toast-notification';
                toast.style.position = 'fixed';
                toast.style.bottom = '20px';
                toast.style.right = '20px';
                toast.style.backgroundColor = '#ff8e53';
                toast.style.color = '#fff';
                toast.style.padding = '12px 24px';
                toast.style.borderRadius = '8px';
                toast.style.fontSize = '14px';
                toast.style.zIndex = '9999';
                toast.style.opacity = '0';
                toast.style.transition = 'opacity 0.3s ease';
                toast.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
                document.body.appendChild(toast);
            }
            
            toast.textContent = message;
            toast.style.opacity = '1';
            
            setTimeout(() => {
                toast.style.opacity = '0';
            }, 2000);
        }

        // Image Error Handling - Show fallback if image doesn't load
        const allImages = document.querySelectorAll('.img-grid');
        allImages.forEach(img => {
            img.addEventListener('error', function() {
                this.style.backgroundColor = '#2a2a3e';
                this.style.display = 'flex';
                this.style.alignItems = 'center';
                this.style.justifyContent = 'center';
                this.style.color = '#ff8e53';
                this.style.fontSize = '14px';
                // Optional: Set a data attribute for fallback
                if (!this.hasAttribute('data-fallback-set')) {
                    this.setAttribute('data-fallback-set', 'true');
                }
            });
        });

        // Smooth Scroll for Anchor Links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Add animation to grid items when they come into view
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        // Set initial styles and observe grid items
        allGridItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(30px)';
            item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            observer.observe(item);
        });

        // Add loading indicator for images
        window.addEventListener('load', () => {
            console.log('Game Saga page fully loaded');
            // Remove any loading spinners if added
            const loaders = document.querySelectorAll('.loading-spinner');
            loaders.forEach(loader => loader.remove());
        });

        // Prevent default form submission
        const searchForm = document.querySelector('.search');
        if (searchForm) {
            searchForm.addEventListener('submit', (e) => {
                e.preventDefault();
                searchGames();
            });
        }

        // Add keyboard shortcut (Ctrl + /) to focus search
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === '/') {
                e.preventDefault();
                searchInput.focus();
                showToast('🔍 Search activated');
            }
        });

        // Console welcome message
        console.log('%c🎮 Welcome to Game Saga! 🎮', 'color: #ff8e53; font-size: 16px; font-weight: bold;');
        console.log('%cUse Ctrl + / to focus search', 'color: #ff6b6b; font-size: 12px;');
