import cors from 'cors'
import express from 'express'
import type { Request, Response } from 'express'
import {client} from './db.ts'
import type {Account, Server}  from './Types.ts'

const app = express()

app.use(cors())
app.use(express.json())


app.post('/login', async (req: Request, res: Response) => {
    
try {
    const account: Account = req.body;

    const result = await client.query('SELECT * FROM users WHERE username = $1', [account.username])

    if (result.rows.length === 0) {
        return res.status(401).json({error: 'Fel användarnamn eller lösenord.'})
    }

    const dbUser: Account = result.rows[0]

    if (dbUser.password !== account.password) {
        return res.status(401).json({error: 'Fel användarnam eller lösenord.'})
    }

    return res.status(200).json({dbUser})

} catch (error){
    return res.status(500).json({error: 'Ett fel inträffade'})
}})

app.post('/register', async (req: Request, res: Response) => {
    const account: Account = req.body
   
    try { 
        await client.query("INSERT INTO users (username, password) VALUES ($1, $2)", [account.username, account.password])
    } catch (err) {
        console.log(err)
        return res.status(500).send(err)
    }
   res.status(201).send('')
})

app.post('/create-server', async (req: Request, res: Response) => {
    const server: Server = req.body

    try {
        await client.query("INSERT INTO servers (name, owner_id) VALUES ($1, $2)", [server.name, server.owner_id])
    } catch (err) {
        console.log(err)
        return res.status(500).send(err)
    }
})

app.get('/get-servers', async (req: Request, res: Response) => {
    const {rows} = await client.query<Server>("SELECT * FROM servers;")

    //Get Servers
    res.json(rows)
})

app.listen(8080, () => {
    console.log('open on port 8080')
})