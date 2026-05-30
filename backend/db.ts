import { Pool } from "pg";

export const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "fullstack",
    password: "0000",
    port: 5432
})