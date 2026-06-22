import { Hono } from 'hono';
import { cors } from 'hono/cors';

import { errorHandler } from './middleware/error-handler';
import { usersRoutes } from './modules/users/users.routes';

const app = new Hono();

app.onError(errorHandler);

app.use(
  '/*',
  cors({
    origin: ['http://localhost:3001'],
    credentials: true,
  }),
);

app.get('/health', (c) => c.json({ status: 'ok' }));

const appRoutes = app.route('/api/users', usersRoutes);

export type AppType = typeof appRoutes;
export default app;
