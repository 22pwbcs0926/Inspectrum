// middlewares/rateLimiter.middleware.js
const requestCounts = new Map();

export const rateLimiter = ({ windowMs, max }) => {
    return (req, res, next) => {
        const apiKeyId = req.apiUser?.apiKeyId;

        if (!apiKeyId) {
            return res.status(401).json({
                error: "API key required",
            });
        }

        const now = Date.now();
        const windowStart = now - windowMs;

        // Initialize storage if missing
        if (!requestCounts.has(apiKeyId)) {
            requestCounts.set(apiKeyId, {
                timestamps: [],
                firstRequestTime: now
            });
        }

        const record = requestCounts.get(apiKeyId);
        const { timestamps, firstRequestTime } = record;

        // Clean up expired timestamps
        while (timestamps.length && timestamps[0] <= windowStart) {
            timestamps.shift();
        }

        // Calculate remaining requests and reset time
        // Subtract 1 because the current request hasn't been added yet—it will be pushed to `timestamps` below.
        const remaining = Math.max(0, max - timestamps.length - 1);
        const resetTime = new Date(timestamps.length ?
            timestamps[0] + windowMs :
            firstRequestTime + windowMs);

        // Set rate limit headers (RFC 6585)
        res.set({
            'X-RateLimit-Limit': max,
            'X-RateLimit-Remaining': remaining,
            'X-RateLimit-Reset': Math.ceil(resetTime.getTime() / 1000), // Unix timestamp
            'Retry-After': remaining === 0 ? Math.ceil((resetTime - now) / 1000) : undefined
        });

        // Check if limit exceeded
        if (timestamps.length >= max) {
            const waitMs = resetTime - now;
            const mins = Math.floor(waitMs / 60000);
            const secs = Math.ceil((waitMs % 60000) / 1000);
            const timeDisplay = `${mins ? `${mins}m ` : ''}${secs}s`; // Eg: 1m 15s

            return res.status(429).json({
                success: false,
                error: `Rate limit exceeded. Try again in ${timeDisplay}`,
                limit: max,
                remaining: 0,
                reset: resetTime.toISOString(),
                window: `${windowMs / 60000} minutes`
            });
        }

        // Record new request
        timestamps.push(now);
        console.log(requestCounts);

        next();
    };
};