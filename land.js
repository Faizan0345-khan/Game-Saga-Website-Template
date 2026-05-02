
        // Mobile Menu Toggle
        const menuIcon = document.getElementById('menu');
        const navMenu = document.querySelector('.nav-menu');
        
        if (menuIcon && navMenu) {
            menuIcon.addEventListener('click', function() {
                navMenu.classList.toggle('active');
                if (navMenu.classList.contains('active')) {
                    menuIcon.classList.remove('bx-menu');
                    menuIcon.classList.add('bx-x');
                } else {
                    menuIcon.classList.remove('bx-x');
                    menuIcon.classList.add('bx-menu');
                }
            });
        }
        
        // Close menu when clicking on a link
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
        
        // Search Functionality
        const searchInput = document.getElementById('sbox');
        const searchButton = document.getElementById('searchBtn');
        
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
        
        function performSearch() {
            const searchTerm = searchInput.value.trim();
            if (searchTerm === '') {
                showToast('🔍 Please enter a game name to search!');
                searchInput.style.borderColor = '#ff6b6b';
                setTimeout(() => {
                    searchInput.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                }, 2000);
            } else {
                showToast(`🔍 Searching for "${searchTerm}"...`);
                console.log(`Searching for: ${searchTerm}`);
            }
        }
        
        if (searchButton) {
            searchButton.addEventListener('click', (e) => {
                e.preventDefault();
                performSearch();
            });
        }
        
        if (searchInput) {
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    performSearch();
                }
            });
        }
        
        // View Full Site Button
        const viewSiteBtn = document.getElementById('viewSiteBtn');
        if (viewSiteBtn) {
            viewSiteBtn.addEventListener('click', () => {
                showToast('🎮 Welcome to the full Game Saga experience!');
            });
        }
        
        // User Icon Click
        const userIcon = document.querySelector('.user-icon');
        if (userIcon) {
            userIcon.addEventListener('click', (e) => {
                e.preventDefault();
                showToast('👤 User profile coming soon!');
            });
        }
        
        // Footer Links Interactive
        const footerLinkElements = document.querySelectorAll('.footer-links ul li a');
        footerLinkElements.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                showToast(`📄 ${link.textContent} page coming soon!`);
            });
        });
        
        // Social Media Links
        const socialLinks = document.querySelectorAll('.social-icons a');
        socialLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                showToast('🔗 Social media integration coming soon!');
            });
        });
        
        // Smooth Scroll for anchor links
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
        
        // Animation on scroll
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
        
        const contentParagraphs = document.querySelectorAll('.content-article p');
        contentParagraphs.forEach(p => {
            p.style.opacity = '0';
            p.style.transform = 'translateY(20px)';
            p.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            observer.observe(p);
        });
        
        // Image error handling
        const allImages = document.querySelectorAll('img');
        allImages.forEach(img => {
            img.addEventListener('error', function() {
                this.style.backgroundColor = '#2a2a3e';
                this.style.padding = '20px';
            });
        });
        
        // Console welcome message
        console.log('%c🎮 Welcome to Game Saga Landing Page! 🎮', 'color: #ff8e53; font-size: 16px; font-weight: bold;');
        console.log('%cExplore the gaming multiverse', 'color: #ff6b6b; font-size: 12px;');
