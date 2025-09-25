import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(__dirname, '.env') });

console.log('DATABASE_URL from .env:', process.env.DATABASE_URL); // Diagnostic log

import express from 'express';
import cors from 'cors'; // Import path
import authRoutes from './routes/auth';
import contentRoutes from './routes/content';
import uploadRoutes from './routes/upload'; // Import uploadRoutes
import teamRoutes from './routes/team'; // Import teamRoutes

const app = express();
const port = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' })); // Aumentar límite para JSON
app.use(express.urlencoded({ extended: true, limit: '50mb' })); // Aumentar límite para form data

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/content', contentRoutes);
app.use('/api/upload', uploadRoutes); // Add upload route
app.use('/api/team', teamRoutes); // Add team route

// Serve static files from the 'uploads' directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get('/', (req, res) => {
  res.send('Kaluconstruye Backend is running!');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
