'use client';

import { useEffect, useState } from 'react';
import { pusherClient } from '@/lib/pusher';
import { useSession } from 'next-auth/react';
import { toaster, ToasterContainer } from 'baseui/toast';

export default function RealTimeProvider({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (!session?.user?.id) return;

    const userId = session.user.id;
    const channelName = `private-${userId}`;
    const channel = pusherClient.subscribe(channelName);

    channel.bind('new-referral', (data: any) => {
        toaster.info(data.message, { autoHideDuration: 5000 });
        // Ideally we would also invalidate queries or update context here
    });

    channel.bind('pusher:subscription_succeeded', () => {
        setIsConnected(true);
    });

    return () => {
        pusherClient.unsubscribe(`private-${userId}`);
    };
  }, [session]);

  return (
    <>
        <ToasterContainer />
        {children}
    </>
  );
}
