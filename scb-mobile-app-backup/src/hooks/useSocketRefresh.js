import { useEffect, useRef } from 'react';
import { getSocket } from '../services/socket';

export function useSocketRefresh(onRefresh, events = []) {
  const callbackRef = useRef(onRefresh);
  callbackRef.current = onRefresh;

  useEffect(() => {
    const socket = getSocket();

    const handler = () => {
      callbackRef.current?.();
    };

    const allEvents = ['data:refresh', ...events];
    allEvents.forEach((event) => socket.on(event, handler));

    return () => {
      allEvents.forEach((event) => socket.off(event, handler));
    };
  }, [events.join(',')]); // eslint-disable-line
}
