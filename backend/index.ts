import cors from 'cors'
import express from 'express'
import type { Request, Response } from 'express'
import {client} from './db.ts'
import type {Account}  from './Types.ts'

const app = express()

app.use(cors())
app.use(express.json())


app.get('/', async (req: Request, res: Response) => {
   const {rows} = await client.query("SELECT * FROM users;")
    
   res.send(rows)
})

app.post('/login', async (req: Request, res: Response) => {
    res.send('HELLO')
})

app.post('/register', async (req: Request, res: Response) => {
    const account: Account = req.body
   
    try { 
        await client.query("INSERT INTO users (username, password) VALUES ($1, $2)", [account.username, account.password])
    } catch (err) {
        console.log(err)
        return res.status(500).send(err)
    }
   res.send('')
})

app.listen(8080, () => {
    console.log('open on port 8080')
})