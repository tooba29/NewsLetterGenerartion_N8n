// Get form elements
const form = document.getElementById('newsletterForm');
const topicInput = document.getElementById('topic');
const audienceInput = document.getElementById('audience');
const emailInput = document.getElementById('email');
const submitBtn = form.querySelector('.submit-btn');
const successMessage = document.getElementById('successMessage');
const errorMessage = document.getElementById('errorMessage');
const emailDisplay = document.getElementById('emailDisplay');
const errorText = document.getElementById('errorText');

// Form submission handler
form.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Hide any previous messages
    successMessage.classList.add('hidden');
    errorMessage.classList.add('hidden');
    
    // Get form values
    const topic = topicInput.value.trim();
    const audience = audienceInput.value.trim();
    const email = emailInput.value.trim();
    
    // Validate inputs
    if (!topic || !audience || !email) {
        showError('Please fill in all fields.');
        return;
    }
    
    // Validate email format
    if (!isValidEmail(email)) {
        showError('Please enter a valid email address.');
        return;
    }
    
    // Show loading state
    submitBtn.disabled = true;
    submitBtn.classList.add('loading');
    const originalText = submitBtn.querySelector('.btn-text').textContent;
    submitBtn.querySelector('.btn-text').textContent = 'Generating';
    
    try {
        // Send data to webhook
        await simulateNewsletterGeneration(topic, audience, email);
        
        // Show success message
        emailDisplay.textContent = email;
        successMessage.classList.remove('hidden');
        
        // Reset form
        form.reset();
        
        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
    } catch (error) {
        showError(error.message || 'Failed to generate newsletter. Please try again.');
    } finally {
        // Reset button state
        submitBtn.disabled = false;
        submitBtn.classList.remove('loading');
        submitBtn.querySelector('.btn-text').textContent = originalText;
    }
});

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show error message
function showError(message) {
    errorText.textContent = message;
    errorMessage.classList.remove('hidden');
    errorMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Send newsletter generation request to webhook
async function simulateNewsletterGeneration(topic, audience, email) {
    const webhookUrl = 'https://toobasparkai.app.n8n.cloud/webhook-test/1211928c-f99d-4a6c-bb1f-17a923f865ec';
    
    const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
            topic: topic,
            audience: audience,
            email: email 
        }),
    });
    
    if (!response.ok) {
        throw new Error('Failed to generate newsletter. Please try again.');
    }
    
    // Return the response data
    return await response.json();
}

// Add input animations
topicInput.addEventListener('focus', function() {
    this.parentElement.style.transform = 'scale(1.01)';
});

topicInput.addEventListener('blur', function() {
    this.parentElement.style.transform = 'scale(1)';
});

audienceInput.addEventListener('focus', function() {
    this.parentElement.style.transform = 'scale(1.01)';
});

audienceInput.addEventListener('blur', function() {
    this.parentElement.style.transform = 'scale(1)';
});

emailInput.addEventListener('focus', function() {
    this.parentElement.style.transform = 'scale(1.01)';
});

emailInput.addEventListener('blur', function() {
    this.parentElement.style.transform = 'scale(1)';
});

// Auto-resize textarea
topicInput.addEventListener('input', function() {
    this.style.height = 'auto';
    this.style.height = (this.scrollHeight) + 'px';
});

// Character count for topic (optional enhancement)
topicInput.addEventListener('input', function() {
    const charCount = this.value.length;
    const helper = this.parentElement.querySelector('.helper-text');
    
    if (charCount > 500) {
        helper.textContent = `Character count: ${charCount}/1000 (Keep it concise for best results)`;
        helper.style.color = '#d97706';
    } else {
        helper.textContent = 'Describe what you want your newsletter to be about';
        helper.style.color = '#718096';
    }
});

