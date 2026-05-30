import cors from 'cors'
import express from 'express'
import type { Request, Response } from 'express'
import {client} from './db.ts'
import type { User, Server } from './Types.ts'

const app = express()

app.use(cors())
app.use(express.json())

app.get('/', async (req: Request, res: Response) => {
   const {rows} = await client.query("SELECT * FROM channels;")
    
   res.send(rows)
})

app.post('/login', async (req: Request, res: Response) => {
    res.send('HELLO')
})

app.listen(8080, () => {
    console.log('open on port 8080')
})