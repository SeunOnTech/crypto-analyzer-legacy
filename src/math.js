/**
 * Financial Calculation Utilities
 */

// Calculate simple moving average
function getMovingAverage(data, period) {
    if (!data || data.length < period) return [];

    var results = [];
    for (var i = 0; i <= data.length - period; i++) {
        var sum = 0;
        for (var j = 0; j < period; j++) {
            sum += data[i + j];
        }
        results.push(sum / period);
    }
    return results;
}

// Calculate standard deviation
function getVolatility(values) {
    var avg = values.reduce(function (a, b) { return a + b; }, 0) / values.length;
    var sqDiff = values.map(function (val) {
        return Math.pow(val - avg, 2);
    });
    var avgSqDiff = sqDiff.reduce(function (a, b) { return a + b; }, 0) / sqDiff.length;
    return Math.sqrt(avgSqDiff);
}

// Calculate total portfolio distribution
function getDistribution(holdings) {
    var total = 0;
    var dist = {};

    holdings.forEach(function (h) {
        if (h.value) total += h.value;
    });

    holdings.forEach(function (h) {
        if (h.symbol) {
            dist[h.symbol] = (h.value / total) * 100;
        }
    });

    return dist;
}

module.exports = {
    getMovingAverage: getMovingAverage,
    getVolatility: getVolatility,
    getDistribution: getDistribution
};
