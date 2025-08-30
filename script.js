document.addEventListener('DOMContentLoaded', function() {
    console.log('Script loaded successfully');
    
    const emailForm = document.getElementById('emailForm');
    const emailInput = document.getElementById('emailInput');
    const submitBtn = document.getElementById('submitBtn');
    const successMessage = document.getElementById('successMessage');
    const landingContent = document.getElementById('landingContent');

    console.log('Elements found:', {
        emailForm: !!emailForm,
        emailInput: !!emailInput,
        submitBtn: !!submitBtn,
        successMessage: !!successMessage,
        landingContent: !!landingContent
    });

    if (!emailForm || !emailInput || !submitBtn || !successMessage || !landingContent) {
        console.error('Some elements not found!');
        return;
    }

    emailForm.addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('Form submitted');
        
        const email = emailInput.value.trim();
        console.log('Email entered:', email);
        
        // Basic email validation
        if (!email || !isValidEmail(email)) {
            console.log('Invalid email, showing error');
            showError('Please enter a valid email address');
            return;
        }

        // Show loading state
        submitBtn.textContent = 'Submitting...';
        submitBtn.disabled = true;
        console.log('Button state changed to loading');
        
        // Simulate API call (replace with actual email collection logic)
        setTimeout(() => {
            console.log('Simulating API call completion');
            
            // Store email in localStorage with timestamp
            const emailData = {
                email: email,
                timestamp: new Date().toISOString(),
                date: new Date().toLocaleDateString(),
                time: new Date().toLocaleTimeString()
            };
            
            // Get existing emails or create new array
            let storedEmails = JSON.parse(localStorage.getItem('longevita_emails') || '[]');
            storedEmails.push(emailData);
            localStorage.setItem('longevita_emails', JSON.stringify(storedEmails));
            
            console.log('Email stored in localStorage:', emailData);
            console.log('Total emails stored:', storedEmails.length);
            
            // Show success message
            showSuccess();
            
            // Reset form
            emailForm.reset();
            
            // Reset button
            submitBtn.textContent = 'Get Started';
            submitBtn.disabled = false;
        }, 1500);
    });

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function showError(message) {
        console.log('Showing error:', message);
        
        // Remove existing error message
        const existingError = document.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }

        // Create and show error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        errorDiv.style.cssText = `
            color: #dc2626;
            background: #fef2f2;
            border: 1px solid #fecaca;
            padding: 10px 15px;
            border-radius: 8px;
            margin: 15px auto;
            max-width: 500px;
            font-size: 0.9rem;
        `;
        
        emailForm.insertAdjacentElement('afterend', errorDiv);
        
        // Remove error message after 5 seconds
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.remove();
            }
        }, 5000);
    }

    function showSuccess() {
        console.log('Showing success message');
        
        // Hide the main content
        landingContent.style.display = 'none';
        console.log('Landing content hidden');
        
        // Show success message with download option
        successMessage.innerHTML = `
            <div class="success-icon">✓</div>
            <h2>Thank you!</h2>
            <p>We've received your email. Welcome to Longevita!</p>
            <p class="redirecting">You'll be the first to know when we launch!</p>
            <div class="download-section">
                <button onclick="downloadEmails()" class="download-btn">Download All Emails (CSV)</button>
                <button onclick="viewStoredEmails()" class="view-btn">View Stored Emails</button>
            </div>
        `;
        successMessage.style.display = 'block';
        console.log('Success message shown');
        
        // Optional: Send email to your backend/email service
        // You can integrate with services like:
        // - EmailJS
        // - Formspree
        // - Netlify Forms
        // - Your own backend API
        
        console.log('Email collected:', emailInput.value);
        
        // Optional: Analytics tracking
        if (typeof gtag !== 'undefined') {
            gtag('event', 'email_signup', {
                'event_category': 'engagement',
                'event_label': 'landing_page'
            });
        }
    }

    // Add some interactive effects
    emailInput.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
    });

    emailInput.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });

    // Add smooth animations
    const features = document.querySelectorAll('.feature');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    features.forEach(feature => {
        feature.style.opacity = '0';
        feature.style.transform = 'translateY(20px)';
        feature.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(feature);
    });

    console.log('Event listeners and animations set up');
});

// Global functions for email management
function downloadEmails() {
    const storedEmails = JSON.parse(localStorage.getItem('longevita_emails') || '[]');
    
    if (storedEmails.length === 0) {
        alert('No emails to download yet!');
        return;
    }
    
    // Create CSV content
    let csvContent = 'Email,Date,Time,Timestamp\n';
    storedEmails.forEach(emailData => {
        csvContent += `"${emailData.email}","${emailData.date}","${emailData.time}","${emailData.timestamp}"\n`;
    });
    
    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `longevita_emails_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    console.log(`Downloaded ${storedEmails.length} emails`);
}

function viewStoredEmails() {
    const storedEmails = JSON.parse(localStorage.getItem('longevita_emails') || '[]');
    
    if (storedEmails.length === 0) {
        alert('No emails stored yet!');
        return;
    }
    
    let emailList = 'Stored Emails:\n\n';
    storedEmails.forEach((emailData, index) => {
        emailList += `${index + 1}. ${emailData.email} (${emailData.date} ${emailData.time})\n`;
    });
    
    alert(emailList);
}

function clearAllEmails() {
    if (confirm('Are you sure you want to clear all stored emails? This cannot be undone.')) {
        localStorage.removeItem('longevita_emails');
        alert('All emails cleared!');
        location.reload();
    }
}
