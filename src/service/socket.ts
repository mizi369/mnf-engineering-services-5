import { io } from 'socket.io-client';

// Using relative path or window.location.origin for same-origin connection
// Specifying transports helps with environments behind reverse proxies
export const socket: any = io(window.location.origin, {
  transports: ['polling', 'websocket'],
  reconnection: true,
  reconnectionAttempts: Infinity,
  reconnectionDelay: 2000,
  timeout: 20000,
});

socket.on('connect_error', (error: any) => {
  console.warn('[SOCKET] Connection Error:', error);
});

socket.on('connect', () => {
  console.log('[SOCKET] Connected successfully to:', window.location.origin);
});
