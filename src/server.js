const http = require('http');
const url = require('url');
const PortfolioAnalyzer = require('./portfolio');

/**
 * Legacy HTTP Server
 * Exposes portfolio data via REST API
 */

const PORT = 3500;

const server = http.createServer(async (req, res) => {
    // Basic CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/json');

    const reqUrl = url.parse(req.url, true);

    // Route: GET /report?user=XXX
    if (reqUrl.pathname === '/report' && req.method === 'GET') {
        const username = reqUrl.query.user || "DefaultUser";

        console.log(`[SERVER] Request received for user: ${username}`);

        try {
            const app = new PortfolioAnalyzer(username);
            // Simulate some dummy holdings for the requested user
            app.addHolding("bitcoin", 1.5, 30000);
            app.addHolding("ethereum", 10, 1500);

            const report = await app.generateReport();

            res.statusCode = 200;
            res.end(JSON.stringify({
                status: "success",
                timestamp: new Date().toISOString(),
                data: report
            }));
        } catch (err) {
            res.statusCode = 500;
            res.end(JSON.stringify({ error: err.message }));
        }
    } else {
        res.statusCode = 404;
        res.end(JSON.stringify({ error: "Endpoint not found. Try /report?user=demo" }));
    }
});

server.listen(PORT, () => {
    console.log(`\n=== Legacy Fintech API Server ===`);
    console.log(`Running at http://localhost:${PORT}`);
    console.log(`Try: curl http://localhost:${PORT}/report?user=investor_01`);
    console.log(`Waiting for connections...\n`);
});
