import { useEffect, useRef } from 'react';
import { getSocket } from '../lib/socket.js';

/**
 * useSocketRefresh - Listens to socket events and calls the refresh callback.
 *
 * @param {Function} onRefresh - Function to call when a refresh event arrives
 * @param {string[]} events    - Additional event names to listen to beyond 'data:refresh'
 *
 * Usage:
 *   useSocketRefresh(loadAll, ['booking:created', 'booking:updated']);
 */
export function useSocketRefresh(onRefresh, events = []) {
  const callbackRef = useRef(onRefresh);
  callbackRef.current = onRefresh;

  useEffect(() => {
    const socket = getSocket();

    const handler = () => {
      callbackRef.current?.();
    };

    // Always listen to the global refresh event
    const allEvents = ['data:refresh', ...events];
    allEvents.forEach((event) => socket.on(event, handler));

    return () => {
      allEvents.forEach((event) => socket.off(event, handler));
    };
  }, [events.join(',')]); // eslint-disable-line
}

