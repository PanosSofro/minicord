import type { Server, Socket } from 'socket.io';

export default function socketHandler(io: Server) {
  io.on('connection', (socket: Socket) => {
    console.log('User connected:', socket.id);

    socket.on('joinServer', ({ serverId }: { serverId: number }) => {
      console.log(`User ${socket.id} joined server ${serverId}`);
      socket.join(`server-${serverId}`);
    });

    socket.on('inviteToGame', ({ from, to }: { from: string; to: string }) => {
      console.log(`User ${from} invited ${to} to a game`);
      io.emit('InviteToGame', { from, to });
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