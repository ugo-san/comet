document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form values
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };

    // Log form data to console (in a real app, you'd send this to a server)
    console.log('Form submitted with data:', formData);

    // Show success message
    const successMessage = document.getElementById('successMessage');
    successMessage.classList.remove('hidden');

    // Reset form
    this.reset();

    // Hide success message after 5 seconds
    setTimeout(function() {
        successMessage.classList.add('hidden');
    }, 5000);
});

// Add basic form validation feedback
const inputs = document.querySelectorAll('input[required], textarea[required]');

inputs.forEach(input => {
    input.addEventListener('blur', function() {
        if (!this.value.trim()) {
            this.style.borderColor = '#ff4444';
        } else {
            this.style.borderColor = '#4caf50';
        }
    });

    input.addEventListener('input', function() {
        if (this.value.trim()) {
            this.style.borderColor = '#4caf50';
        }
    });
});
