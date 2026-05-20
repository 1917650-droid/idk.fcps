# Unblock Browser

A JavaScript-based web browser utility designed to help bypass website restrictions and access blocked content.

## Features

- 🌐 **Browse Blocked Websites**: Access websites that may be restricted on your network
- 🔒 **Privacy Protection**: Hide referrer information and strip tracking headers
- 📜 **History Management**: Full browsing history with back/forward navigation
- ⚡ **Cache Control**: Optional cache bypass for fresh content
- 🎨 **Modern UI**: Clean, intuitive interface with responsive design
- 💾 **Session Persistence**: Settings saved to localStorage

## Getting Started

### Installation

1. Clone or download this repository
2. Open `index.html` in a web browser
3. Enter a website URL to start browsing

### Usage

1. **Enter URL**: Type the website address in the input field
   - Format: `example.com` or `https://example.com`
   - The browser will automatically add the protocol if missing

2. **Configure Options**:
   - **Bypass Cache**: Forces fresh content from the server
   - **Hide Referrer**: Prevents sending referrer information
   - **Strip Headers**: Removes blocking security headers

3. **Navigate**:
   - Use Back/Forward buttons to navigate history
   - Click Refresh to reload the current page
   - Address bar shows the current URL

## How It Works

The Unblock Browser uses several techniques to bypass restrictions:

### Header Stripping
Removes security headers that may block content:
- `X-Frame-Options`
- `Content-Security-Policy`
- `X-Content-Type-Options`
- `Strict-Transport-Security`

### Referrer Hiding
Prevents websites from tracking your origin

### Bypass Scripts
Injects scripts into loaded pages to:
- Override Content Security Policy restrictions
- Bypass frame restrictions
- Remove blocking meta tags

### History Management
- Maintains browsing history
- Supports back/forward navigation
- Keeps last 50 pages in memory

## File Structure

```
unblock-browser/
├── index.html           # Main HTML structure
├── styles.css          # UI styling and layout
├── app.js              # Main application logic
├── unblock-proxy.js    # Proxy utilities and header management
└── README.md           # Documentation
```

## Configuration

Settings are automatically saved to browser's localStorage:
- Proxy options preferences
- User selections

Clear localStorage to reset settings:
```javascript
localStorage.removeItem('unblockerOptions');
```

## Technical Details

### Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled
- HTML5 iframe support required

### Limitations
- Some websites with strict CORS policies may not load properly
- JavaScript-heavy sites may not function correctly
- Streaming media may have limitations
- Real-time features may be affected

### Security Considerations
- This tool bypasses security restrictions
- Use responsibly and only for legitimate purposes
- Be aware of your organization's acceptable use policy
- Visiting malicious sites carries risk regardless of proxy method

## API Reference

### UnblockProxy Class

```javascript
const proxy = new UnblockProxy();

// URL Management
proxy.normalizeUrl(url)        // Normalize and validate URL
proxy.addToHistory(url)        // Add to browsing history
proxy.getCurrentUrl()          // Get current URL
proxy.goBack()                 // Navigate back
proxy.goForward()              // Navigate forward

// Options
proxy.stripHeaders(headers)    // Remove blocking headers
proxy.injectBypassScript(html) // Inject bypass script
proxy.fixRelativeUrls(html)    // Fix relative URLs

// Cache
proxy.cacheContent(url)        // Cache page content
proxy.getCachedContent(url)    // Retrieve cached content
proxy.clearCache()             // Clear all cache
```

### UnblockBrowser Class

```javascript
const browser = new UnblockBrowser();

// Navigation
browser.visitUrl()             // Visit URL from input
browser.loadUrl(url)           // Load specific URL
browser.goBack()               // Go back in history
browser.goForward()            // Go forward in history
browser.refresh()              // Refresh current page

// Options
browser.getOptions()           // Get current options
browser.saveOptions()          // Save options to localStorage
browser.loadOptions()          // Load options from localStorage

// Utilities
browser.exportHistory()        // Export browsing history
browser.clearHistory()         // Clear browsing history
browser.clearCache()           // Clear cache
```

## Environment Variables

No environment variables required for basic setup.

For production deployment, consider:
- `PROXY_TIMEOUT`: Request timeout (default: 30s)
- `MAX_REDIRECT`: Maximum redirects to follow (default: 10)
- `CACHE_SIZE`: Maximum cache size in MB (default: 50MB)

## Troubleshooting

### Website Won't Load
1. Check URL format
2. Ensure internet connection
3. Try disabling "Strip Headers"
4. Check browser console for errors

### Scripts Not Working
- Some sites may detect proxy and block content
- JavaScript execution may be disabled by security policy
- Try enabling "Strip Headers" option

### Performance Issues
- Disable "Bypass Cache" to improve speed
- Clear cache periodically
- Close unused tabs/windows

## Contributing

Contributions welcome! Areas for improvement:
- Enhanced proxy algorithms
- Better CSP bypassing
- Performance optimization
- Additional browser features

## Disclaimer

This tool is provided for educational purposes. Users are responsible for:
- Complying with applicable laws and regulations
- Following their organization's policies
- Using the tool only for legitimate purposes
- Not accessing unauthorized content

The developers assume no liability for misuse or damage caused by this tool.

## License

MIT License - Feel free to use and modify

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review browser console for error messages
3. Test in a different browser
4. Report issues with detailed steps to reproduce
