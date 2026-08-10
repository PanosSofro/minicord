import { Client } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

export const client = new Client({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
});

await client.connect();
