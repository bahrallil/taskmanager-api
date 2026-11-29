import 'dotenv/config';
import path from 'node:path'; 
import { fileURLToPath } from 'node:url'; 
const __dirname = path.dirname(fileURLToPath(import.meta.url)); 
export const config = {
    port: Number(process.env.PORT) || 3000,
    corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:4200', 
    nodeEnv: process.env.NODE_ENV || 'development', 
    dataFile: path.join(__dirname, '..', '..', 'data', 'tasks.json') };

