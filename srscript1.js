
        // Tab functionality
        document.addEventListener('DOMContentLoaded', function() {
            const tabButtons = document.querySelectorAll('.tab-button');
            const tabContents = document.querySelectorAll('.advice-content');

            tabButtons.forEach(button => {
                button.addEventListener('click', () => {
                    // Remove active class from all buttons and contents
                    tabButtons.forEach(btn => btn.classList.remove('active'));
                    tabContents.forEach(content => content.classList.remove('active'));
                    
                    // Add active class to clicked button
                    button.classList.add('active');
                    
                    // Show corresponding content
                    const tabId = button.getAttribute('data-tab') + '-tab';
                    document.getElementById(tabId).classList.add('active');
                });
            });
            
  const toggleBtn = document.getElementById('darkModeToggle');

  // Set correct button text on page load
  document.addEventListener('DOMContentLoaded', () => {
    toggleBtn.textContent = document.body.classList.contains('dark-mode') ? '☀️ Light Mode' : '🌙 Dark Mode';
  });

  // Toggle dark mode on button click
  toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    toggleBtn.textContent = document.body.classList.contains('dark-mode') ? '☀️ Light Mode' : '🌙 Dark Mode';
  });



            // Mobile menu toggle
            const mobileMenu = document.querySelector('.mobile-menu');
            const navLinks = document.querySelector('.nav-links');

            mobileMenu.addEventListener('click', () => {
                navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            });


            // Responsive adjustment for nav links
            window.addEventListener('resize', () => {
                if (window.innerWidth > 768) {
                    navLinks.style.display = 'flex';
                } else {
                    navLinks.style.display = 'none';
                }
            });

            // Smooth scrolling for anchor links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        targetElement.scrollIntoView({
                            behavior: 'smooth'
                        });
                    }
                });
            });


            function openGmail(event) {
    event.preventDefault();

    const email = event.target.email.value;
    const yourEmail = "youremail@example.com"; // <-- change to your real email
    const subject = encodeURIComponent("New Newsletter Subscription");
    const body = encodeURIComponent(`Hello, I would like to subscribe to your newsletter. My email is: ${email}`);

    // Open Gmail (or default email client)
    window.location.href = `mailto:${yourEmail}?subject=${subject}&body=${body}`;
  }


    //email part 
    function openGmail(event) {
    event.preventDefault(); // Prevent the actual form submission

    const emailInput = document.querySelector('.newsletter-input').value;

    if (emailInput) {
      alert(`Warning: Suraj, this will open Gmail and might redirect you.\n\nEmail submitted: ${emailInput}`);
     
    }
  }
  
            // Newsletter form submission
            const newsletterForm = document.querySelector('.newsletter-form');
            if (newsletterForm) {
                newsletterForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    const emailInput = this.querySelector('input[type="email"]');
                    if (emailInput.value) {
                        alert('Thanks for subscribing! Startup advice is on its way to your inbox.');
                        emailInput.value = '';
                        
                    }
                    
                });
            }
        });

         window.botpress.init({
    "botId": "5eada8c4-7203-4120-a7d0-5017bf3c0d5d",
    "configuration": {
      "composerPlaceholder": "Ask me anything!!",
      "botName": "Suraj Chatbot",
      "botAvatar": "first1.png",
      "botDescription": "hi!",
      "website": {},
      "email": {},
      "phone": {},
      "termsOfService": {},
      "privacyPolicy": {},
      "color": "#d3a63c",
      "variant": "solid",
      "themeMode": "light",
      "fontFamily": "rubik",
      "radius": 4
    },
    "clientId": "7299fc46-e0d1-4653-a9e8-4809d7e167a3"
  });




    
