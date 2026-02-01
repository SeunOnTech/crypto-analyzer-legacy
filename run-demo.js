const PortfolioAnalyzer = require('./src/portfolio');

async function runDemo() {
    console.log("=== Legacy Crypto Analyzer v1.0 ===");

    const app = new PortfolioAnalyzer("TestUser_001");

    // Simulate adding some legacy holdings
    // Bitcoin bought at $30k
    app.addHolding("bitcoin", 1.5, 30000);
    // Ethereum bought at $1500
    app.addHolding("ethereum", 10, 1500);
    // Solana bought at $20 (Lucky trade!)
    app.addHolding("solana", 50, 20);

    try {
        const report = await app.generateReport();
        console.log("\n--- GENERATED REPORT ---");
        console.log(JSON.stringify(report, null, 2));
    } catch (err) {
        console.error("Error generating report:", err);
    }
}

runDemo();
