document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');
    
    mobileMenuBtn.addEventListener('click', function() {
        nav.style.display = nav.style.display === 'block' ? 'none' : 'block';
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (window.innerWidth <= 768) {
                    nav.style.display = 'none';
                }
            }
        });
    });

    // Testimonial Carousel
    const carouselTrack = document.querySelector('.carousel-track');
    const prevBtn = document.querySelector('.carousel-btn.prev');
    const nextBtn = document.querySelector('.carousel-btn.next');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    let currentIndex = 0;
    
    function updateCarousel() {
        testimonialCards.forEach((card, idx) => {
            card.classList.toggle('active', idx === currentIndex);
        });
        const cardWidth = testimonialCards[0].offsetWidth + 20; // Including gap
        carouselTrack.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
    }
    
    nextBtn.addEventListener('click', function() {
        currentIndex = (currentIndex + 1) % testimonialCards.length;
        updateCarousel();
    });
    
    prevBtn.addEventListener('click', function() {
        currentIndex = (currentIndex - 1 + testimonialCards.length) % testimonialCards.length;
        updateCarousel();
    });

    // Auto-advance carousel
    let carouselInterval = setInterval(() => {
        nextBtn.click();
    }, 5000);

    // Pause auto-advance on hover
    carouselTrack.addEventListener('mouseenter', () => {
        clearInterval(carouselInterval);
    });
    
    carouselTrack.addEventListener('mouseleave', () => {
        carouselInterval = setInterval(() => {
            nextBtn.click();
        }, 5000);
    });

    // Initialize carousel
    updateCarousel();

    // Responsive adjustments
    function handleResize() {
        // Reset carousel position on resize
        currentIndex = 0;
        updateCarousel();
        
        // Show/hide navigation based on screen size
        if (window.innerWidth > 768) {
            nav.style.display = 'flex';
        } else {
            nav.style.display = 'none';
        }
    }
    
    window.addEventListener('resize', handleResize);
    handleResize();

    // Animation on scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.feature-card, .feature-item, .testimonial-card');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                element.classList.add('animate-fade-in');
            }
        });
    };
    
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Run once on load
});

// Simple fade-in animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in {
        animation: fadeIn 0.6s ease forwards;
    }
`;
document.head.appendChild(style);

// Carousel functionality for testimonials
const track = document.querySelector('.carousel-track');
const cards = Array.from(document.querySelectorAll('.testimonial-card'));
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');
let currentIndex = 0;

function updateCarousel() {
    cards.forEach((card, idx) => {
        card.classList.toggle('active', idx === currentIndex);
    });
    const cardWidth = cards[0].offsetWidth + 20; // 20px gap
    track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
}

prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + cards.length) % cards.length;
    updateCarousel();
});

nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % cards.length;
    updateCarousel();
});

window.addEventListener('resize', updateCarousel);

document.addEventListener('DOMContentLoaded', () => {
    updateCarousel();
});


document.addEventListener('DOMContentLoaded', function() {
    // Message sending functionality
    const messageInput = document.querySelector('.message-text');
    const sendBtn = document.querySelector('.send-btn');
    const chatContainer = document.querySelector('.community-chat .container');
    
    function sendMessage() {
        const messageText = messageInput.value.trim();
        if (messageText) {
            // Create new message element
            const messageDiv = document.createElement('div');
            messageDiv.className = 'message sent';
            
            const senderDiv = document.createElement('div');
            senderDiv.className = 'message-sender';
            
            const senderName = document.createElement('span');
            senderName.className = 'sender-name';
            senderName.textContent = 'You';
            
            const timeSpan = document.createElement('span');
            timeSpan.className = 'message-time';
            
            // Get current time
            const now = new Date();
            timeSpan.textContent = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
            
            senderDiv.appendChild(senderName);
            senderDiv.appendChild(timeSpan);
            
            const contentDiv = document.createElement('div');
            contentDiv.className = 'message-content';
            
            const messageP = document.createElement('p');
            messageP.textContent = messageText;
            
            contentDiv.appendChild(messageP);
            
            messageDiv.appendChild(senderDiv);
            messageDiv.appendChild(contentDiv);
            
            // Add to chat container
            chatContainer.appendChild(messageDiv);
            
            // Clear input
            messageInput.value = '';
            
            // Scroll to bottom
            messageDiv.scrollIntoView({ behavior: 'smooth' });
            
            // Simulate reply after 1-3 seconds
            setTimeout(simulateReply, 1000 + Math.random() * 2000);
        }
    }
    
    function simulateReply() {
        const sampleReplies = [
            "That's a great question!",
            "I've had similar experiences with my loved one.",
            "Have you tried the techniques we discussed last week?",
            "There's a new study about that which might help.",
            "My mother responded well to music therapy."
        ];
        
        const randomReply = sampleReplies[Math.floor(Math.random() * sampleReplies.length)];
        
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message received';
        
        const senderDiv = document.createElement('div');
        senderDiv.className = 'message-sender';
        
        const avatarImg = document.createElement('img');
        avatarImg.className = 'sender-avatar';
        avatarImg.src = `https://randomuser.me/api/portraits/${Math.random() > 0.5 ? 'wo' : ''}men/${Math.floor(Math.random() * 100)}.jpg`;
        avatarImg.alt = 'User';
        
        const senderName = document.createElement('span');
        senderName.className = 'sender-name';
        senderName.textContent = ['Sarah', 'Michael', 'Lisa', 'James', 'Emma'][Math.floor(Math.random() * 5)];
        
        const timeSpan = document.createElement('span');
        timeSpan.className = 'message-time';
        
        const now = new Date();
        timeSpan.textContent = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        
        senderDiv.appendChild(avatarImg);
        senderDiv.appendChild(senderName);
        senderDiv.appendChild(timeSpan);
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        
        const messageP = document.createElement('p');
        messageP.textContent = randomReply;
        
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'message-actions';
        
        const likeBtn = document.createElement('button');
        likeBtn.className = 'action-btn';
        likeBtn.innerHTML = '<i class="far fa-thumbs-up"></i>';
        
        const replyBtn = document.createElement('button');
        replyBtn.className = 'action-btn';
        replyBtn.innerHTML = '<i class="far fa-comment"></i> Reply';
        
        actionsDiv.appendChild(likeBtn);
        actionsDiv.appendChild(replyBtn);
        
        contentDiv.appendChild(messageP);
        contentDiv.appendChild(actionsDiv);
        
        messageDiv.appendChild(senderDiv);
        messageDiv.appendChild(contentDiv);
        
        chatContainer.appendChild(messageDiv);
        messageDiv.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Event listeners
    sendBtn.addEventListener('click', sendMessage);
    
    messageInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // Like button functionality
    document.addEventListener('click', function(e) {
        if (e.target.closest('.action-btn')) {
            const btn = e.target.closest('.action-btn');
            if (btn.innerHTML.includes('fa-thumbs-up')) {
                btn.innerHTML = '<i class="fas fa-thumbs-up"></i>';
                btn.style.color = 'var(--primary)';
            }
        }
    });
});

  document.addEventListener('DOMContentLoaded', function() {
            const carouselItems = document.querySelectorAll('.carousel-item');
            let currentItem = 0;
            
            function rotateCarousel() {
                // Hide current item
                carouselItems[currentItem].classList.remove('active');
                
                // Move to next item
                currentItem = (currentItem + 1) % carouselItems.length;
                
                // Show next item
                carouselItems[currentItem].classList.add('active');
            }
            
            // Start rotation every 5 seconds
            const carouselInterval = setInterval(rotateCarousel, 5000);
            
            // Pause on hover
            const hero = document.querySelector('.hero');
            hero.addEventListener('mouseenter', () => clearInterval(carouselInterval));
            hero.addEventListener('mouseleave', () => {
                carouselInterval = setInterval(rotateCarousel, 5000);
            });
            
            // Mobile menu toggle
            const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
            const nav = document.querySelector('.nav');
            
            mobileMenuBtn.addEventListener('click', () => {
                nav.classList.toggle('active');
                mobileMenuBtn.innerHTML = nav.classList.contains('active') 
                    ? '<i class="fas fa-times"></i>' 
                    : '<i class="fas fa-bars"></i>';
            });
        });