import { useEffect, useState } from 'react';
import { api } from '@/api/client';

export function UserPage({ userId }: { userId: string }) {
  const [user, setUser] = useState<{
    name: string;
    email: string;
  } | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      const res = await api.api.users[':id'].$get({
        param: { id: userId },
      });

      if (res.ok) {
        const data = await res.json();
        setUser(data);
      }
    };

    fetchUser();
  }, [userId]);

  if (!user) return <div>Загрузка...</div>;

  return (
    <div>
      <h1>{user.name}</h1>
      <p>{user.email}</p>
    </div>
  );
}
