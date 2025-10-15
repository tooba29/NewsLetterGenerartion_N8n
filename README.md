# Newsletter Generator Frontend

A beautiful, modern frontend for AI-powered newsletter generation.

## Features

- **Clean, Modern UI**: Beautiful gradient design with smooth animations
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Form Validation**: Client-side validation for email and topic inputs
- **User-Friendly**: Clear feedback messages and loading states
- **Accessible**: Semantic HTML and keyboard-friendly navigation

## Getting Started

### Quick Start

1. Simply open `index.html` in your web browser
2. No build process or dependencies required!

### Usage

1. Enter your newsletter topic or prompt in the text area
2. Enter your email address where you want to receive the newsletter
3. Click "Generate Newsletter"
4. Wait for confirmation that your newsletter is being generated

## Files Structure

```
├── index.html      # Main HTML file with form structure
├── styles.css      # CSS styling with modern design
├── script.js       # JavaScript for form handling and validation
├── logo.png        # Your logo image
└── README.md       # This file
```

## Integrating with Backend API

The frontend is currently set up with a simulated API call. To integrate with your actual backend:

1. Open `script.js`
2. Find the `simulateNewsletterGeneration` function (around line 72)
3. Replace the simulation code with your actual API endpoint:

```javascript
async function simulateNewsletterGeneration(topic, email) {
    const response = await fetch('YOUR_API_ENDPOINT_HERE', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
            topic: topic,
            email: email 
        }),
    });
    
    if (!response.ok) {
        throw new Error('Failed to generate newsletter');
    }
    
    return await response.json();
}
```

### Expected API Response

Your backend should return a JSON response indicating success:

```json
{
    "success": true,
    "message": "Newsletter generation started"
}
```

For errors, throw an appropriate error or return:

```json
{
    "success": false,
    "error": "Error message here"
}
```

## Customization

### Colors

The main gradient colors can be changed in `styles.css`:

```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

Replace `#667eea` and `#764ba2` with your brand colors.

### Logo

Replace `logo.png` with your own logo image. Recommended size: 200x200px or larger (square format).

### Fonts

The project uses the Inter font from Google Fonts. To change the font:

1. Update the Google Fonts link in `index.html`
2. Update the font-family in `styles.css`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements

Possible additions you could make:

- Newsletter preview before sending
- Multiple email recipients
- Template selection
- Save drafts functionality
- Newsletter history
- Advanced formatting options

## License

Free to use and modify for your projects.

