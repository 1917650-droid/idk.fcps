/**
 * Unblock Browser - Main Application
 */

class UnblockBrowser {
    constructor() {
        this.proxy = new UnblockProxy();
        this.options = {
            bypassCache: false,
            hideReferrer: true,
            stripHeaders: true
        };
        this.loadOptions();
        this.initializeUI();
    }

    /**
     * Initialize UI elements
     */
    initializeUI() {
        // Elements
        this.urlInput = document.getElementById('urlInput');
        this.goBtn = document.getElementById('goBtn');
        this.backBtn = document.getElementById('backBtn');
        this.forwardBtn = document.getElementById('forwardBtn');
        this.refreshBtn = document.getElementById('refreshBtn');
        this.browserFrame = document.getElementById('browserFrame');
        this.loadingIndicator = document.getElementById('loadingIndicator');
        this.errorMessage = document.getElementById('errorMessage');

        // Options
        this.bypassCacheCheckbox = document.getElementById('bypassCacheCheckbox');
        this.hideReferrerCheckbox = document.getElementById('hideReferrerCheckbox');
        this.stripHeadersCheckbox = document.getElementById('stripHeadersCheckbox');
        this.clearHistoryBtn = document.getElementById('clearHistoryBtn');
        this.clearCacheBtn = document.getElementById('clearCacheBtn');

        // Event listeners
        this.goBtn.addEventListener('click', () => this.visitUrl());
        this.urlInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.visitUrl();
        });

        this.backBtn.addEventListener('click', () => this.goBack());
        this.forwardBtn.addEventListener('click', () => this.goForward());
        this.refreshBtn.addEventListener('click', () => this.refresh());

        this.bypassCacheCheckbox.addEventListener('change', () => this.saveOptions());
        this.hideReferrerCheckbox.addEventListener('change', () => this.saveOptions());
        this.stripHeadersCheckbox.addEventListener('change', () => this.saveOptions());

        this.clearHistoryBtn.addEventListener('click', () => this.clearHistory());
        this.clearCacheBtn.addEventListener('click', () => this.clearCache());

        // Update button states
        this.updateButtonStates();
    }

    /**
     * Load URL from input
     */
    visitUrl() {
        const url = this.urlInput.value.trim();
        if (!url) {
            this.showError('Please enter a URL');
            return;
        }

        try {
            const normalizedUrl = this.proxy.normalizeUrl(url);
            this.loadUrl(normalizedUrl);
        } catch (e) {
            this.showError('Invalid URL: ' + e.message);
        }
    }

    /**
     * Load URL in browser
     */
    async loadUrl(url) {
        try {
            this.showLoading();
            this.hideError();

            const cached = this.proxy.getCachedContent(url);
            if (cached && !this.options.bypassCache) {
                this.displayContent(url, cached);
                this.proxy.addToHistory(url);
                this.updateUI(url);
                return;
            }

            // Fetch content with proxy options
            const fetchOptions = {
                method: 'GET',
                headers: this.getHeaders(),
                credentials: 'omit'
            };

            const response = await fetch(url, fetchOptions);

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }

            let html = await response.text();

            // Process HTML
            if (this.options.stripHeaders) {
                html = this.proxy.injectBypassScript(html);
            }

            html = this.proxy.fixRelativeUrls(html, url);

            // Cache content
            this.proxy.cacheContent(url, html);

            // Display content
            this.displayContent(url, html);

            // Add to history
            this.proxy.addToHistory(url);

            // Update UI
            this.updateUI(url);

        } catch (e) {
            this.showError('Error loading page: ' + e.message);
            console.error('Load error:', e);
        } finally {
            this.hideLoading();
        }
    }

    /**
     * Display content in iframe
     */
    displayContent(url, html) {
        try {
            const doc = this.browserFrame.contentDocument;
            if (!doc) {
                throw new Error('Cannot access iframe document');
            }

            doc.open();
            doc.write(html);
            doc.close();

            // Set base URL for relative links
            const baseTag = doc.createElement('base');
            baseTag.href = url;
            doc.head.insertBefore(baseTag, doc.head.firstChild);

        } catch (e) {
            console.error('Display error:', e);
            this.showError('Error displaying content: ' + e.message);
        }
    }

    /**
     * Get fetch headers with bypass options
     */
    getHeaders() {
        const headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        };

        if (this.options.hideReferrer) {
            headers['Referer'] = '';
            headers['Origin'] = '';
        }

        return headers;
    }

    /**
     * Go back in history
     */
    goBack() {
        const url = this.proxy.goBack();
        if (url) {
            this.loadUrl(url);
        }
    }

    /**
     * Go forward in history
     */
    goForward() {
        const url = this.proxy.goForward();
        if (url) {
            this.loadUrl(url);
        }
    }

    /**
     * Refresh current page
     */
    refresh() {
        const currentUrl = this.proxy.getCurrentUrl();
        if (currentUrl) {
            // Bypass cache for refresh
            const savedBypassCache = this.options.bypassCache;
            this.options.bypassCache = true;
            this.loadUrl(currentUrl);
            this.options.bypassCache = savedBypassCache;
        }
    }

    /**
     * Clear browsing history
     */
    clearHistory() {
        if (confirm('Are you sure you want to clear browsing history?')) {
            this.proxy.clearHistory();
            this.urlInput.value = '';
            this.displayContent('about:blank', '<html><body></body></html>');
            this.updateButtonStates();
        }
    }

    /**
     * Clear cache
     */
    clearCache() {
        if (confirm('Are you sure you want to clear the cache?')) {
            this.proxy.clearCache();
            // Reload current page from server
            const currentUrl = this.proxy.getCurrentUrl();
            if (currentUrl) {
                this.loadUrl(currentUrl);
            }
        }
    }

    /**
     * Update UI with current URL
     */
    updateUI(url) {
        this.urlInput.value = url;
        this.updateButtonStates();
    }

    /**
     * Update button states
     */
    updateButtonStates() {
        this.backBtn.disabled = !this.proxy.canGoBack();
        this.forwardBtn.disabled = !this.proxy.canGoForward();
    }

    /**
     * Show loading indicator
     */
    showLoading() {
        this.loadingIndicator.classList.remove('hidden');
    }

    /**
     * Hide loading indicator
     */
    hideLoading() {
        this.loadingIndicator.classList.add('hidden');
    }

    /**
     * Show error message
     */
    showError(message) {
        this.errorMessage.textContent = message;
        this.errorMessage.classList.remove('hidden');
        setTimeout(() => this.hideError(), 5000);
    }

    /**
     * Hide error message
     */
    hideError() {
        this.errorMessage.classList.add('hidden');
    }

    /**
     * Load options from localStorage
     */
    loadOptions() {
        try {
            const saved = localStorage.getItem('unblockerOptions');
            if (saved) {
                this.options = { ...this.options, ...JSON.parse(saved) };
            }
        } catch (e) {
            console.warn('Error loading options:', e);
        }
    }

    /**
     * Save options to localStorage
     */
    saveOptions() {
        try {
            this.options.bypassCache = this.bypassCacheCheckbox.checked;
            this.options.hideReferrer = this.hideReferrerCheckbox.checked;
            this.options.stripHeaders = this.stripHeadersCheckbox.checked;

            localStorage.setItem('unblockerOptions', JSON.stringify(this.options));
        } catch (e) {
            console.warn('Error saving options:', e);
        }
    }

    /**
     * Get options
     */
    getOptions() {
        return { ...this.options };
    }

    /**
     * Export browsing history
     */
    exportHistory() {
        return this.proxy.exportHistory();
    }
}

/**
 * Initialize browser when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
    window.browser = new UnblockBrowser();

    // Update checkboxes from saved options
    document.getElementById('bypassCacheCheckbox').checked = window.browser.options.bypassCache;
    document.getElementById('hideReferrerCheckbox').checked = window.browser.options.hideReferrer;
    document.getElementById('stripHeadersCheckbox').checked = window.browser.options.stripHeaders;
});
