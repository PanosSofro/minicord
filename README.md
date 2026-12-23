# MiniCord

A full-stack, real-time chat app inspired by Discord. Users can register, create or join servers, manage memberships, and chat with other members in real time.

**Live demo:** [minicord-jet.vercel.app](https://minicord-jet.vercel.app/)

## Features

- Account registration and login
- Create, join, and leave chat servers
- Server member lists
- Room-based live messaging with Socket.IO
- Responsive React interface

## Tech and engineering

- **Frontend:** React, TypeScript, Vite, React Router
- **Backend:** Node.js, Express, TypeScript, REST API
- **Real time:** Socket.IO rooms and event-driven messaging
- **Database:** PostgreSQL with parameterized queries via `pg`
- **Deployment:** Vercel (frontend), Render (API), Neon (PostgreSQL)

The frontend calls the Express API for account and server operations. Socket.IO broadcasts chat messages to clients in the selected server room. Chat messages are currently transient and are not stored in PostgreSQL.

