import { PrismaClient } from '@prisma/client';
import { PrismaLibSQL } from '@prisma/adapter-libsql';
import { createClient } from '@libsql/client';

// Initialize the direct database connection
const libsql = createClient({
  url: process.env.DATABASE_URL || 'file:./prisma/dev.db',
});

// Pass the connection to the Prisma adapter
const adapter = new PrismaLibSQL(libsql);

// Maintain a single database connection in Next.js development
const globalForPrisma = global as unknown as { prisma: PrismaClient };
export const prisma = globalForPrisma.prisma || new PrismaClient({ adapter });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
