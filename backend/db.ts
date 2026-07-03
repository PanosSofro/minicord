import { Client } from "pg";
import dotenv from "dotenv"

dotenv.config()

export const client = new Client({
    connectionString: process.env.PGURI
})

await client.connect();

