import { zValidator } from '@hono/zod-validator';
import { Hono } from 'hono';

import { createUser, getUser } from './users.handlers';
import { createUserSchema } from './users.schema';

export const usersRoutes = new Hono()
  .get('/:id', async (c) => {
    const id = c.req.param('id');
    return c.json(await getUser(id));
  })
  .post('/', zValidator('json', createUserSchema), async (c) => {
    const body = c.req.valid('json');
    return c.json(await createUser(body), 201);
  });
