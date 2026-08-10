import type { Server, Socket } from 'socket.io';

export default function socketHandler(io: Server) {
  
  io.on('connection', (socket: Socket) => {
    console.log('User connected:', socket.id);

    socket.on('joinServer', ({ serverId }: { serverId: number }) => {
      console.log(`User ${socket.id} joined server ${serverId}`);
      socket.join(`server-${serverId}`);
    });
    
    socket.on('startGame', (data) => {
      io.emit('startGame', data);
    });

    socket.on('inviteToGame', (data) => {
      console.log(`User ${data.from} invited ${data.to} to a game`);
      io.emit('inviteToGame', data);
    });

    socket.on('message', (data) => {
      console.log('Message:', data);
      io.to(`server-${data.serverId}`).emit('message', data);
    });

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });
}