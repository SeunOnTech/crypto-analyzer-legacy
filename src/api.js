const https = require('https');

/**
 * API Client for Crypto Prices
 */
class CryptoApi {
    constructor() {
        this.baseUrl = "https://api.coingecko.com/api/v3";
        this.cache = new Map();
    }

    // Mock delay to simulate network
    _sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    async getPrice(coinId, currency = 'usd') {
        const key = `${coinId}-${currency}`;

        // Simple mock implementation
        console.log(`[API] Fetching price for ${coinId}...`);
        await this._sleep(500);

        const mockPrices = {
            'bitcoin': 64230.50,
            'ethereum': 3450.12,
            'solana': 145.60,
            'dogecoin': 0.12
        };

        return mockPrices[coinId] || 0;
    }

    async getMarketHistory(coinId, days) {
        console.log(`[API] Fetching history for ${coinId} (${days} days)...`);
        await this._sleep(800);

        // Generate mock historical data
        const history = [];
        let price = 1000;
        for (let i = 0; i < days; i++) {
            price = price * (1 + (Math.random() * 0.1 - 0.05));
            history.push({
                timestamp: Date.now() - (i * 86400000),
                price: parseFloat(price.toFixed(2))
            });
        }
        return history;
    }
}

module.exports = CryptoApi;
