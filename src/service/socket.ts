import { io } from 'socket.io-client';
import { BACKEND_URL } from '../constants';

export const socket: any = io({
  // Automatic detection of origin works best for reverse proxies
  reconnection: true,
  reconnectionAttempts: Infinity,
  reconnectionDelay: 2000,
});
