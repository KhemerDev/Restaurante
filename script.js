
        // Toggle mobile menu
        function toggleMenu() {
            const menu = document.getElementById('mobile-menu');
            const btn = document.getElementById('menu-btn');
            menu.classList.toggle('show');
            btn.setAttribute('aria-expanded', menu.classList.contains('show'));
        }

        // Smooth scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
                }
            });
        });

        // Menu filter
        function filterMenu(category) {
            const items = document.querySelectorAll('#menu-grid .menu-card');
            const buttons = document.querySelectorAll('.filter-btn');
            buttons.forEach(btn => btn.classList.remove('active'));
            event.target.classList.add('active');
            items.forEach(item => {
                item.style.display = (category === 'all' || item.dataset.category === category) ? 'block' : 'none';
            });
        }

        // Reservation Form
        document.getElementById('reservationForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const alert = document.getElementById('reservationAlert');
            alert.style.display = 'block';
            alert.className = 'alert success';
            alert.textContent = 'Reserva solicitada! Entraremos em contato para confirmar.';
            setTimeout(() => {
                alert.style.display = 'none';
                this.reset();
            }, 5000);
        });

        // Newsletter subscribe
        function subscribeNewsletter() {
            const email = document.getElementById('newsletterEmail').value;
            if (email) {
                alert('Obrigado por se inscrever! Receberá nossas novidades em breve.');
                document.getElementById('newsletterEmail').value = '';
            } else {
                alert('Por favor, insira um email válido.');
            }
        }

        // Modal functions
        function openModal() {
            document.getElementById('orderModal').style.display = 'block';
        }
        function closeModal() {
            document.getElementById('orderModal').style.display = 'none';
        }

        // Parallax effect for hero
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallax = document.querySelector('.parallax-bg');
            parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
        });

        // Fade-in animation on scroll
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });
        document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
   