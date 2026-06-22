import { HTTPException } from 'hono/http-exception';

import type { CreateUserInput } from './users.schema';
import * as usersService from './users.service';

export async function getUser(id: string) {
  const user = await usersService.getUserById(id);

  if (!user) {
    throw new HTTPException(404, { message: 'User not found' });
  }

  return user;
}

export async function createUser(body: CreateUserInput) {
  return usersService.createUser(body);
}
