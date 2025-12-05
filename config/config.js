/**
 * PanelCraft Configuration
 * Replace with your actual values in production
 */

const CONFIG = {
    // Stripe Configuration
    stripe: {
        // Public key (safe to expose in frontend)
        publicKey: 'pk_test_YOUR_STRIPE_PUBLIC_KEY',

        // Product/Price ID for the $7 panel set
        priceId: 'price_YOUR_PRICE_ID',

        // Success and cancel URLs
        successUrl: window.location.origin + '/app/download.html?session_id={CHECKOUT_SESSION_ID}',
        cancelUrl: window.location.origin + '/app/builder.html'
    },

    // API endpoints (if using serverless functions)
    api: {
        createCheckoutSession: '/api/create-checkout-session',
        verifyPayment: '/api/verify-payment'
    },

    // Product settings
    product: {
        name: 'PanelCraft Panel Set',
        price: 7.00,
        currency: 'usd',
        maxPanels: 10
    },

    // Analytics (optional)
    analytics: {
        enabled: false,
        googleAnalyticsId: 'G-XXXXXXXXXX'
    }
};

// Stripe handler utilities
const StripeHandler = {
    stripe: null,

    /**
     * Initialize Stripe
     */
    init() {
        if (typeof Stripe !== 'undefined' && CONFIG.stripe.publicKey !== 'pk_test_YOUR_STRIPE_PUBLIC_KEY') {
            this.stripe = Stripe(CONFIG.stripe.publicKey);
        }
    },

    /**
     * Create checkout session and redirect
     * @param {Object} metadata - Additional metadata to pass
     */
    async checkout(metadata = {}) {
        if (!this.stripe) {
            console.warn('Stripe not initialized. Using demo mode.');
            return false;
        }

        try {
            // In production, this would call your serverless function
            const response = await fetch(CONFIG.api.createCheckoutSession, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    priceId: CONFIG.stripe.priceId,
                    successUrl: CONFIG.stripe.successUrl,
                    cancelUrl: CONFIG.stripe.cancelUrl,
                    metadata
                })
            });

            const { sessionId } = await response.json();

            // Redirect to Stripe Checkout
            const { error } = await this.stripe.redirectToCheckout({ sessionId });

            if (error) {
                console.error('Stripe error:', error);
                return false;
            }

            return true;
        } catch (error) {
            console.error('Checkout error:', error);
            return false;
        }
    },

    /**
     * Verify payment session
     * @param {string} sessionId - Stripe session ID
     */
    async verifyPayment(sessionId) {
        try {
            const response = await fetch(`${CONFIG.api.verifyPayment}?session_id=${sessionId}`);
            const data = await response.json();
            return data.paid === true;
        } catch (error) {
            console.error('Payment verification error:', error);
            return false;
        }
    }
};

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CONFIG, StripeHandler };
}
