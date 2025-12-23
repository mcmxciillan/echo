import PusherServer from 'pusher';
import PusherClient from 'pusher-js';

// Singleton for Server
export const pusherServer = new PusherServer({
  appId: process.env.PUSHER_APP_ID || 'mock_app_id',
  key: process.env.NEXT_PUBLIC_PUSHER_KEY || 'mock_key',
  secret: process.env.PUSHER_SECRET || 'mock_secret',
  cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER || 'us2',
  useTLS: true,
});

// Singleton for Client
export const pusherClient = new PusherClient(
  process.env.NEXT_PUBLIC_PUSHER_KEY || 'mock_key', 
  {
    cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER || 'us2',
    authEndpoint: '/api/pusher/auth',
  }
);
