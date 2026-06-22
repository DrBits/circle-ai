import { eq } from 'drizzle-orm';

import { db } from '../../db/client';
import { users } from '../../db/schema';
import type { CreateUserInput } from './users.schema';

export async function getUserById(id: string) {
  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.id, id))
    .limit(1);

  return user ?? null;
}

export async function createUser(input: CreateUserInput) {
  const [user] = await db.insert(users).values(input).returning();
  return user;
}
