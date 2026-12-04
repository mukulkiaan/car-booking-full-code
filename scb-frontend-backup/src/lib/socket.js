import { io } from 'socket.io-client';
import { getStoredAuth } from './api.js';

const BASE = import.meta.env.VITE_API_URL || 'https://safarsetu-backend-production-cd62.up.railway.app';

let socket = null;

export function getSocket() {
  if (!socket) {
    socket = io(BASE, {
      transports: ['websocket', 'polling'],
      reconnectionAttempts: 10,
      reconnectionDelay: 2000,
      autoConnect: true,
    });

    socket.on('connect', () => {
      // Join role-based room on connect
      const auth = getStoredAuth();
      if (auth?.role) {
        socket.emit('join', auth.role);
      }
    });

    socket.on('disconnect', () => {
      // Will auto-reconnect
    });
  }
  return socket;
}

export function disconnectSocket() {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}

