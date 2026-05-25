import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

let stompClient = null;

export const connectWebSocket = (shipmentId, onLocationUpdate) => {
  const socket = new SockJS('http://localhost:8080/ws');
  
  stompClient = new Client({
    webSocketFactory: () => socket,
    onConnect: () => {
      console.log('WebSocket connected');
      stompClient.subscribe(
        `/topic/track/${shipmentId}`,
        (message) => {
          const location = JSON.parse(message.body);
          onLocationUpdate(location);
        }
      );
    },
    onDisconnect: () => {
      console.log('WebSocket disconnected');
    },
    reconnectDelay: 5000,
  });

  stompClient.activate();
};

export const disconnectWebSocket = () => {
  if (stompClient) {
    stompClient.deactivate();
  }
};