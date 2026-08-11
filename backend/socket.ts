import type { Server, Socket } from 'socket.io';

export default function socketHandler(io: Server) {
  io.on('connection', (socket: Socket) => {
    console.log('User connected:', socket.id);
    
    socket.on('joinServer', ({ serverId }: { serverId: number }) => {
      socket.join(`server-${serverId}`);
    });

    socket.on('message', (data) => {
      io.to(`server-${data.serverId}`).emit('message', data);
    });

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });
}