import cors from 'cors';
import express from 'express';
import type { Request, Response } from 'express';
import http from 'http';
import { Server } from 'socket.io';
import { client } from './db.ts';
import type { Account, ServerType } from './Types.ts';
import socketHandler from './socket.ts';

const app = express();

//Vet inte om det här är nödvändigt. Lade till det för att kunna köra backend på render
app.use(
  cors({
    origin: [
      'https://minicord-git-main-panos-projects-5c79a583.vercel.app',
      'https://minicord-jet.vercel.app',
      'http://localhost:3000',
      'http://localhost:5173',
      'http://localhost:8080',
      'https://minicord-sc84.onrender.com',
    ],
    credentials: true,
  }),
);

app.use(express.json());

app.post('/login', async (req: Request<void, void, Account, void>, res: Response) => {
  try {
    const account = req.body;

    const result = await client.query<Account>('SELECT * FROM users WHERE username = $1', [
      account.username,
    ]);

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Fel användarnamn eller lösenord.' });
    }

    const dbUser = result.rows[0];

    if (dbUser?.password !== account.password) {
      return res.status(401).json({ error: 'Fel användarnam eller lösenord.' });
    }

    return res.status(200).json({ dbUser });
  } catch (error) {
    console.error('LOGIN ERROR:', error);
    return res.status(500).json({ error: 'Ett fel inträffade' });
  }
});

app.post('/register', async (req: Request<void, void, Account, void>, res: Response) => {
  const account = req.body;

  if (!account?.username?.trim() || !account?.password) {
    return res.status(400).json({ error: 'Username and password are required.' });
  }

  if (account.password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters.' });
  }

  try {
    await client.query('INSERT INTO users (username, password) VALUES ($1, $2)', [
      account.username.trim(),
      account.password,
    ]);
  } catch (err: unknown) {
    if (typeof err === 'object' && err !== null && 'code' in err && err.code === '23505') {
      return res.status(409).json({ error: 'That username is already taken.' });
    }
    console.error('REGISTER ERROR:', err);
    return res.status(500).json({ error: 'Could not create account. Please try again.' });
  }
  return res.status(201).json({ success: true });
});

app.post('/create-server', async (req: Request<void, void, ServerType, void>, res: Response) => {
  const server = req.body;

  try {
    await client.query('INSERT INTO servers (name, owner_id) VALUES ($1, $2)', [
      server.name,
      server.owner_id,
    ]);
  } catch (err) {
    return res.status(500).send(err);
  }
  res.status(201).send('');
});

app.post(
  '/server-members',
  async (req: Request<void, void, { serverId: string }, void>, res: Response) => {
    const { serverId } = req.body;

    if (!serverId) {
      return res.status(400).json({
        error: 'serverId is required',
      });
    }

    try {
      const members = await client.query('SELECT user_id FROM server_users WHERE server_id = $1', [
        serverId,
      ]);

      if (members.rows.length === 0) {
        return res.status(400).json({ error: 'No users in this server' });
      }

      return res.status(200).json({ members: members.rows });
    } catch (err) {
      res.status(400).send('failed');
    }
  },
);

app.post('/get-members', async (req: Request<void, {}, { members: [] }, void>, res: Response) => {
  const { members } = req.body;

  try {
    const users = await client.query('SELECT * FROM users WHERE id = ANY($1)', [members]);
    res.status(200).json({ users: users.rows });
  } catch (err) {
    res.status(400).send({ error: 'Could not fetch users' });
  }
});

app.post(
  '/join-server-by-name',
  async (req: Request<void, void, { serverName: string; userId: number }, void>, res: Response) => {
    const { serverName, userId } = req.body;

    if (!serverName?.trim() || !userId) {
      return res.status(400).json({ error: 'serverName and userId are required' });
    }

    try {
      const serverResult = await client.query('SELECT id FROM servers WHERE name = $1', [
        serverName.trim(),
      ]);

      if (serverResult.rows.length === 0) {
        return res.status(404).json({ error: 'Server not found' });
      }

      const serverId: number = serverResult.rows[0].id;

      await client.query(
        `INSERT INTO server_users (server_id, user_id)
       VALUES ($1, $2)
       ON CONFLICT (user_id, server_id) DO NOTHING`,
        [serverId, userId],
      );

      return res.status(200).json({ serverId });
    } catch (err) {
      return res.status(500).json({ error: 'Could not join server' });
    }
  },
);

app.get(
  '/dashboard/:userID',
  async (req: Request<{ userID: string }, void, void, void>, res: Response) => {
    const { rows } = await client.query<{ server_id: number }>(
      'SELECT server_id FROM server_users WHERE user_id = $1',
      [req.params.userID],
    );

    const server_ids: Number[] = rows.map((id) => id.server_id);

    const servers = await client.query<ServerType>('SELECT * FROM servers WHERE id = ANY($1)', [
      server_ids,
    ]);

    res.json(servers.rows);
  },
);

app.post(
  '/leave-server',
  async (req: Request<void, void, { serverId: number; userId: number }, void>, res: Response) => {
    const { serverId, userId } = req.body;

    try {
      await client.query('DELETE FROM server_users WHERE server_id = $1 AND user_id = $2', [
        serverId,
        userId,
      ]);
      res.status(200).json({ message: 'Left server successfully' });
    } catch (err) {
      res.status(500).json({ error: 'Could not leave server' });
    }
  },
);

app.delete(
  '/servers/:serverId',
  async (req: Request<{ serverId: string }, void, void, { userId: string }>, res: Response) => {
    const serverId = Number(req.params.serverId);
    const userId = Number(req.query.userId);

    await client.query('DELETE FROM channels WHERE server_id = $1', [serverId]);
    await client.query('DELETE FROM server_users WHERE server_id = $1', [serverId]);

    const result = await client.query<Number>(
      'DELETE FROM servers WHERE id = $1 AND owner_id = $2 RETURNING id',
      [serverId, userId],
    );

    if (result.rowCount === 0) {
      return res.status(403).json({ error: 'Not owner or server not found' });
    }

    res.status(200).json({ success: true });
  },
);

const httpServer = http.createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: [
      'http://localhost:5173',
      'https://minicord-jet.vercel.app',
      'https://minicord-git-master-panos-projects-5c79a583.vercel.app',
      'http://localhost:8080',
      'https://minicord-sc84.onrender.com',
    ],
    credentials: true,
    methods: ['GET', 'POST'],
  },
});

socketHandler(io);

const port = process.env.PORT || 8080;

httpServer.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
