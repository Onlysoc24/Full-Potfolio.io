// script.js

// ** 1. Project Data Structure (Centralized Data Source) **
const projectData = {
    1: {
        title: "Personal Portfolio Website",
        description: "A fully responsive portfolio website built using HTML, Tailwind CSS, and JavaScript showcasing my skills and projects.",
        images: [
            "cover.jpg",
            "20250517_171619.jpg", 
            "20250517_170213.jpg",
            "profile.jpg" 
        ]
    },
    2: {
        title: "E-commerce Website",
        description: "Developed a modern online store using Bootstrap and custom CSS with product listings, shopping cart, and checkout functionality.",
        images: [
            "20250214_091314.jpg", 
            "20250214_091318.jpg",
            "20250214_091321.jpg",
            "20250214_091327.jpg",
        ]
    },
    3: {
        title: "Blogging Platform",
        description: "Created a blogging platform with user authentication, CRUD operations, and a comment system using JavaScript and MySQL.",
        images: [
            "20250517_143955.jpg",
            "20250517_144000.jpg",
            "20250214_091329.jpg",
            "20250214_091335.jpg",
        ]
    },
    4: {
        title: "Architectural Designs",
        description: "A professional collection of 3D models and high-quality renderings created using AutoCAD, Revit, and Twinmotion, showcasing precision drafting and visualization skills.",
        images: [
            "20250214_091415.jpg",
            "20250214_091400.jpg",
            "20250214_091358.jpg",
            "20250214_091357.jpg",
            "20250214_091353.jpg",
            "20250214_091341.jpg",
        ]
    },
    5: {
        title: "Teaching Platform & Curriculum",
        description: "Developed comprehensive lesson plans, slides, and resource material for teaching modern Frontend (React) and Backend (Node/MongoDB) development to aspiring developers.",
        images: [
            "1 TEACHERS.jpg",
            "2 TEACH.jpg",
            "3 TEACH.jpg",
        ]
    },
    6: {
        title: "Graphic Design Portfolio",
        description: "A professional showcase of branding, vector illustration, and digital art created using Adobe Photoshop and Corel Draw, emphasizing visual precision and structured design.",
        images: [
            "20250517_170210.jpg",
            "20250214_091338.jpg",
        ]
    }
};


// ** 2. Mobile Menu Toggle **
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = mobileMenu.querySelectorAll('a');

function toggleMobileMenu() {
    mobileMenu.classList.toggle('hidden');
}
menuToggle.addEventListener('click', toggleMobileMenu);
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (!mobileMenu.classList.contains('hidden')) {
            toggleMobileMenu();
        }
    });
});


// ** 3. Contact Form Submission Handler **
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault(); 
        
        const submitButton = contactForm.querySelector('button[type="submit"]');
        submitButton.disabled = true;
        submitButton.textContent = 'Sending...';

        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value
        };

        console.log('Form data ready to send:', formData);

        // Simulate network request
        setTimeout(() => {
            formMessage.textContent = `Thank you, ${formData.name}! Your message has been sent.`;
            formMessage.classList.remove('hidden', 'text-red-500');
            formMessage.classList.add('text-accent-orange');
            contactForm.reset(); 

            // Hide message after 5 seconds
            setTimeout(() => {
                formMessage.classList.add('hidden');
                submitButton.textContent = 'Send Message';
                submitButton.disabled = false;
            }, 5000);

        }, 1500); 
    });
}


// ** 4. Scroll Animation Logic (Intersection Observer) **
function setupScrollAnimations() {
    const animatedItems = document.querySelectorAll('.animate-item');

    if ('IntersectionObserver' in window) {
        const observerOptions = {
            root: null, 
            rootMargin: '0px',
            threshold: 0.1 
        };
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible'); 
                    observer.unobserve(entry.target); 
                }
            });
        }, observerOptions);

        animatedItems.forEach(item => {
            observer.observe(item);
        });
    } else {
        // Fallback for non-supporting browsers
        animatedItems.forEach(item => {
            item.classList.add('is-visible');
        });
    }
}

// ** 5. Skill Tabbed Interface Logic **
function setupSkillTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    // Activate the first tab (Frontend) on load
    document.querySelector('[data-tab="frontend"]').classList.add('active');
    document.querySelector('[data-content="frontend"]').classList.remove('hidden');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');

            // 1. Deactivate all buttons and hide all content
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => {
                content.classList.add('hidden');
                content.classList.remove('is-visible'); 
            });

            // 2. Activate clicked button
            button.classList.add('active');

            // 3. Show target content and trigger animation
            const targetContent = document.querySelector(`[data-content="${targetTab}"]`);
            if (targetContent) {
                targetContent.classList.remove('hidden');
                setTimeout(() => targetContent.classList.add('is-visible'), 50); 
            }
        });
    });
}

// ** 6. Project Modal Logic **
function setupProjectModal() {
    const modal = document.getElementById('project-modal');
    const modalContent = modal.querySelector('.modal-content');
    const closeBtn = document.getElementById('close-modal-btn');
    const titleEl = document.getElementById('modal-title');
    const descriptionEl = document.getElementById('modal-description');
    const imageGrid = document.getElementById('modal-image-grid');
    const viewButtons = document.querySelectorAll('.view-project-btn');

    // Close Modal Handler
    const closeModal = () => {
        modalContent.classList.remove('show');
        document.body.classList.remove('modal-active');
        setTimeout(() => {
            modal.classList.add('hidden');
            imageGrid.innerHTML = ''; // Clear images
        }, 300); // Match transition duration
    };

    // Event Listeners for closing modal
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        // Close when clicking the backdrop, but not the content
        if (e.target.classList.contains('modal-backdrop')) {
            closeModal();
        }
    });

    // Open Modal Handler
    viewButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const card = e.target.closest('.project-card');
            const projectId = card.getAttribute('data-project-id');
            const project = projectData[projectId];

            if (!project) return;

            // Update modal content
            titleEl.textContent = project.title;
            descriptionEl.textContent = project.description;
            
            // Populate image grid with actual image files
            imageGrid.innerHTML = ''; 
            
            project.images.forEach((imageFileName, index) => {
                const item = document.createElement('div');
                item.classList.add('modal-image-item');
                
                // Create actual image tag
                const img = document.createElement('img');
                img.src = imageFileName; // Use the actual file path
                img.alt = `Snapshot for ${project.title}`;
                
                item.appendChild(img);
                imageGrid.appendChild(item);

                // Staggered entry animation trigger
                setTimeout(() => {
                    item.classList.add('animated-enter');
                }, 50 + index * 100); 
            });

            // Show modal with transition
            modal.classList.remove('hidden');
            document.body.classList.add('modal-active'); // Prevent background scroll
            setTimeout(() => {
                modalContent.classList.add('show');
            }, 50); 
        });
    });
}


// ** 7. Initialize all functionalities when the DOM is fully loaded **
document.addEventListener('DOMContentLoaded', () => {
    setupScrollAnimations();
    setupSkillTabs();
    setupProjectModal(); 
});