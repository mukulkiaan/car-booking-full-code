import { io } from 'socket.io-client';
import AsyncStorage from '@react-native-async-storage/async-storage';

const BASE_URL = 'https://safarsetubackend-18-10-26.onrender.com';

let socket = null;

export function getSocket() {
  if (!socket) {
    socket = io(BASE_URL, {
      transports: ['websocket', 'polling'],
      reconnectionAttempts: 15,
      reconnectionDelay: 2000,
      autoConnect: true,
    });

    socket.on('connect', async () => {
      try {
        const authData = await AsyncStorage.getItem('authUser');
        if (authData) {
          const auth = JSON.parse(authData);
          if (auth?.role) {
            socket.emit('join', auth.role);
          }
        }
      } catch {
        // ignore
      }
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
