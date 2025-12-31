// server.js
import express from 'express';
import { Worker } from 'worker_threads';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

import authRoutes from './routes/auth.routes.js';
import dimensionRoutes from './routes/dimension.routes.js';
import apiRoutes from './routes/api.routes.js';
import keyRoutes from './routes/key.routes.js';
import assistantRoutes from './routes/assistant.routes.js';
import jobsRoutes from './routes/job.routes.js';
import playgroundRoutes from './routes/playground.routes.js'

import dotenv from 'dotenv';
dotenv.config();

// __dirname polyfill for ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(
    cors({
        origin: [

        ],
        methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);

// Parse JSON only if content-type is JSON
app.use((req, res, next) => {
    if (req.headers['content-type']?.includes('application/json')) {
        express.json()(req, res, next);
    } else {
        next();
    }
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/dimensions', dimensionRoutes);
app.use('/api/key', keyRoutes);
app.use('/api', apiRoutes);
app.use('/api/assistant', assistantRoutes);
app.use('/api/jobs', jobsRoutes);

// test
app.use('/api/playground', playgroundRoutes)

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        version: '2.0.0-normalized'
    });
});

// Start worker inside the web dyno
const workerPath = path.join(__dirname, 'workers', 'jobWorker.js');
const worker = new Worker(workerPath);

worker.on('online', () => console.log('[Worker] online'));
worker.on('message', (msg) => console.log('[Worker] message:', msg));
worker.on('error', (err) => console.error('[Worker] error:', err));
worker.on('exit', (code) => console.log('[Worker] exited with code', code));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log('New normalized embedding flow active');
});
