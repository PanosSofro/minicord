import cors from 'cors'
import express from 'express'
import type { Request, Response } from 'express'
import {pool} from './db.ts'
import type { User, Server } from './Types.ts'

const app = express()

app.use(cors())
app.use(express.json())

app.get('/register', async (req: Request, res: Response) => {
   
})

app.listen(8080, () => {
    console.log('open on port 8080')
})