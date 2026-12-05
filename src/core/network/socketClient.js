import { io } from 'socket.io-client';
import { SOCKET_URL } from '../constants/endpoints.js';

const SALON_EVENTS = [
  'salon:status_updated',
  'seat:updated',
  'barber:updated',
  'serial:created',
  'serial:updated',
  'serial:day_reset',
  'review:created',
  'review:updated',
];

let socket = null;

export function connectSalonSocket(onRealtimeUpdate) {
  if (socket) return socket;

  socket = io(SOCKET_URL, {
    transports: ['websocket', 'polling'],
    reconnectionAttempts: 10,
    reconnectionDelay: 1500,
  });

  SALON_EVENTS.forEach((event) => {
    socket.on(event, (payload) => onRealtimeUpdate?.(event, payload));
  });

  return socket;
}

export function disconnectSalonSocket() {
  if (!socket) return;
  socket.disconnect();
  socket = null;
}
