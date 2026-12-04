import { Server } from 'socket.io';

let io = null;

export const initSocket = (httpServer, allowedOrigins = []) => {
  io = new Server(httpServer, {
    cors: {
      origin: (origin, callback) => {
        // Allow mobile apps, curl, server-to-server with no origin
        if (!origin) return callback(null, true);
        if (
          allowedOrigins.indexOf(origin) !== -1 ||
          allowedOrigins.includes('*') ||
          origin.endsWith('.netlify.app') ||
          origin.includes('localhost')
        ) {
          callback(null, true);
        } else {
          callback(null, true); // Permissive for websocket connections
        }
      },
      methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE'],
      credentials: true,
    },
    transports: ['websocket', 'polling'],
  });

  io.on('connection', (socket) => {
    // console.log(`🔌 [Socket.io] Client connected: ${socket.id}`);

    // Join room (e.g. role-based or user-based)
    socket.on('join', (room) => {
      if (room) {
        socket.join(room);
        // console.log(`🔌 [Socket.io] ${socket.id} joined room: ${room}`);
      }
    });

    socket.on('disconnect', () => {
      // console.log(`🔌 [Socket.io] Client disconnected: ${socket.id}`);
    });
  });

  return io;
};

export const getIO = () => io;

export const emitEvent = (event, data = {}) => {
  try {
    if (io) {
      io.emit(event, data);
      // Also emit a general refresh event so any listener picks it up
      if (event !== 'data:refresh') {
        io.emit('data:refresh', { event, ...data, timestamp: Date.now() });
      }
    }
  } catch (err) {
    console.error('SOCKET_EMIT_ERROR:', err);
  }
};

