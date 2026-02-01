const CryptoApi = require('./api');
const MathUtils = require('./math');

/**
 * Main Portfolio Analyzer Application
 */
class PortfolioAnalyzer {
    constructor(user) {
        this.user = user;
        this.holdings = [];
        this.api = new CryptoApi();
    }

    addHolding(symbol, amount, avgBuyPrice) {
        this.holdings.push({
            symbol: symbol.toLowerCase(),
            amount: parseFloat(amount),
            buyPrice: parseFloat(avgBuyPrice)
        });
    }

    async generateReport() {
        console.log(`Generating report for ${this.user}...`);

        const report = {
            totalValue: 0,
            totalCost: 0,
            metrics: {},
            positions: []
        };

        // Process each holding
        for (const h of this.holdings) {
            const currentPrice = await this.api.getPrice(h.symbol);
            const value = currentPrice * h.amount;
            const cost = h.buyPrice * h.amount;

            report.totalValue += value;
            report.totalCost += cost;

            h.value = value; // Store for distribution calc

            report.positions.push({
                asset: h.symbol.toUpperCase(),
                quantity: h.amount,
                current_price: currentPrice,
                total_value: value.toFixed(2),
                unrealized_pl: (value - cost).toFixed(2),
                roi_percent: (((value - cost) / cost) * 100).toFixed(2)
            });
        }

        // Calculate advanced metrics
        const positionValues = report.positions.map(p => parseFloat(p.total_value));
        report.metrics.volatility = MathUtils.getVolatility(positionValues).toFixed(2);
        report.metrics.distribution = MathUtils.getDistribution(this.holdings);
        report.metrics.net_profit = (report.totalValue - report.totalCost).toFixed(2);

        return report;
    }
}

// Example usage script
/*
const app = new PortfolioAnalyzer("DemoUser");
app.addHolding("bitcoin", 0.5, 30000);
app.addHolding("ethereum", 10, 1500);
app.generateReport().then(r => console.log(JSON.stringify(r, null, 2)));
*/

module.exports = PortfolioAnalyzer;
