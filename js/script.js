
// DOM Elements
const menuButton = document.getElementById('menu');
const navList = document.getElementById('actions');
const navLinks = document.querySelectorAll('#actions a');
const sections = document.querySelectorAll('section');
const nav = document.querySelector('nav');

// Toggle Mobile Menu
menuButton.addEventListener('click', () => {
    navList.classList.toggle('active');
    menuButton.classList.toggle('active');
    
    // Prevent body scrolling when menu is open
    if (navList.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navList.classList.remove('active');
        menuButton.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && navList.classList.contains('active')) {
        navList.classList.remove('active');
        menuButton.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Smooth Scrolling for Navigation Links
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    // Add/remove scrolled class to navbar
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
    
    // Update active nav link based on scroll position
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Observe elements to animate
document.querySelectorAll('.card, .skill, .container-text, .container-imgs').forEach(el => {
    observer.observe(el);
});

// Form submission (if you add a form later)
document.querySelectorAll('.btn[href="#contact"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
    });
});

// Initialize
window.addEventListener('DOMContentLoaded', () => {
    // Set current year in footer (optional)
    const yearSpan = document.querySelector('footer time');
    if (yearSpan) {
        const currentYear = new Date().getFullYear();
        yearSpan.textContent = currentYear;
    }
    
    // Add loading animation
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});


// Login & Registration Form Functionality
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const showRegisterLink = document.getElementById('showRegister');
const showLoginLink = document.getElementById('showLogin');
const loginFormSection = document.querySelector('.login-form');
const registerFormSection = document.querySelector('.register-form');

// Toggle between login and register forms
if (showRegisterLink && showLoginLink) {
    showRegisterLink.addEventListener('click', (e) => {
        e.preventDefault();
        loginFormSection.classList.add('hidden');
        registerFormSection.classList.remove('hidden');
    });

    showLoginLink.addEventListener('click', (e) => {
        e.preventDefault();
        registerFormSection.classList.add('hidden');
        loginFormSection.classList.remove('hidden');
    });
}

// Toggle password visibility
function togglePasswordVisibility(inputId, toggleButtonId) {
    const passwordInput = document.getElementById(inputId);
    const toggleButton = document.getElementById(toggleButtonId);
    
    if (passwordInput && toggleButton) {
        toggleButton.addEventListener('click', () => {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            // Toggle eye icon
            const icon = toggleButton.querySelector('i');
            if (type === 'password') {
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            } else {
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            }
        });
    }
}

// Initialize password toggles
togglePasswordVisibility('password', 'togglePassword');
togglePasswordVisibility('registerPassword', 'toggleRegisterPassword');
togglePasswordVisibility('confirmPassword', 'toggleConfirmPassword');

// Form validation functions
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePassword(password) {
    // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
    const re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    return re.test(password);
}

// Login form submission
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Reset error messages
        document.querySelectorAll('.error-message').forEach(el => {
            el.textContent = '';
        });
        
        // Get form values
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();
        const remember = document.getElementById('remember').checked;
        
        let isValid = true;
        
        // Validate username/email
        if (!username) {
            document.getElementById('username-error').textContent = 'Username or email is required';
            isValid = false;
        }
        
        // Validate password
        if (!password) {
            document.getElementById('password-error').textContent = 'Password is required';
            isValid = false;
        } else if (password.length < 6) {
            document.getElementById('password-error').textContent = 'Password must be at least 6 characters';
            isValid = false;
        }
        
        if (isValid) {
            // Simulate API call
            const submitBtn = loginForm.querySelector('.login-btn');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';
            submitBtn.disabled = true;
            
            // Simulate API delay
            setTimeout(() => {
                // For demo purposes - always successful
                const successMessage = document.createElement('div');
                successMessage.className = 'success-message';
                successMessage.innerHTML = '<i class="fas fa-check-circle"></i> Login successful! Redirecting...';
                loginForm.prepend(successMessage);
                
                // Reset form
                loginForm.reset();
                
                // Show success message for 2 seconds then redirect
                setTimeout(() => {
                    // In a real app, you would redirect to dashboard
                    alert('Login successful! In a real application, you would be redirected to your dashboard.');
                    
                    // Reset button
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    successMessage.remove();
                }, 2000);
            }, 1500);
        }
    });
}

// Registration form submission
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Reset error messages
        document.querySelectorAll('.error-message').forEach(el => {
            el.textContent = '';
        });
        
        // Get form values
        const fullName = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('registerPassword').value.trim();
        const confirmPassword = document.getElementById('confirmPassword').value.trim();
        const terms = document.getElementById('terms').checked;
        
        let isValid = true;
        
        // Validate full name
        if (!fullName) {
            document.getElementById('fullName-error').textContent = 'Full name is required';
            isValid = false;
        } else if (fullName.length < 2) {
            document.getElementById('fullName-error').textContent = 'Full name must be at least 2 characters';
            isValid = false;
        }
        
        // Validate email
        if (!email) {
            document.getElementById('email-error').textContent = 'Email is required';
            isValid = false;
        } else if (!validateEmail(email)) {
            document.getElementById('email-error').textContent = 'Please enter a valid email address';
            isValid = false;
        }
        
        // Validate password
        if (!password) {
            document.getElementById('registerPassword-error').textContent = 'Password is required';
            isValid = false;
        } else if (password.length < 8) {
            document.getElementById('registerPassword-error').textContent = 'Password must be at least 8 characters';
            isValid = false;
        } else if (!validatePassword(password)) {
            document.getElementById('registerPassword-error').textContent = 'Password must contain uppercase, lowercase, and numbers';
            isValid = false;
        }
        
        // Validate confirm password
        if (!confirmPassword) {
            document.getElementById('confirmPassword-error').textContent = 'Please confirm your password';
            isValid = false;
        } else if (password !== confirmPassword) {
            document.getElementById('confirmPassword-error').textContent = 'Passwords do not match';
            isValid = false;
        }
        
        // Validate terms
        if (!terms) {
            alert('Please accept the terms and conditions');
            isValid = false;
        }
        
        if (isValid) {
            // Simulate API call
            const submitBtn = registerForm.querySelector('.register-btn');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating account...';
            submitBtn.disabled = true;
            
            // Simulate API delay
            setTimeout(() => {
                // For demo purposes - always successful
                const successMessage = document.createElement('div');
                successMessage.className = 'success-message';
                successMessage.innerHTML = '<i class="fas fa-check-circle"></i> Account created successfully!';
                registerForm.prepend(successMessage);
                
                // Reset form
                registerForm.reset();
                
                // Show success message for 3 seconds then switch to login
                setTimeout(() => {
                    successMessage.remove();
                    registerFormSection.classList.add('hidden');
                    loginFormSection.classList.remove('hidden');
                    
                    // Reset button
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }, 3000);
            }, 1500);
        }
    });
}

// Social login buttons
document.querySelectorAll('.social-btn').forEach(button => {
    button.addEventListener('click', () => {
        const provider = button.classList.contains('google-btn') ? 'Google' : 'GitHub';
        alert(`In a real application, this would redirect to ${provider} authentication`);
    });
});

// Forgot password link
document.querySelector('.forgot-password')?.addEventListener('click', (e) => {
    e.preventDefault();
    const email = prompt('Please enter your email address to reset your password:');
    if (email && validateEmail(email)) {
        alert(`Password reset instructions have been sent to ${email}`);
    } else if (email) {
        alert('Please enter a valid email address');
    }
});






