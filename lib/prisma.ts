import { PrismaClient } from '@prisma/client';

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ['query'],
    datasources: {
      db: {
        url: process.env.DATABASE_URL,
      },
    },
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

/**
 * Multi-tenant Prisma Extension
 * This extension automatically filters queries by organizationId
 */
export const tenantPrisma = (organizationId: string) => {
  return prisma.$extends({
    query: {
      $allModels: {
        async $allOperations({ model, operation, args, query }) {
          // Skip for models that don't have organizationId (like Organization itself)
          // or for operations that don't need filtering
          const skipModels = ['Organization'];
          if (skipModels.includes(model)) {
            return query(args);
          }

          // Automatically inject organizationId into filters
          if (['findFirst', 'findMany', 'count', 'update', 'updateMany', 'delete', 'deleteMany'].includes(operation)) {
            args.where = { ...args.where, organizationId };
          }

          // Automatically inject organizationId into create
          if (operation === 'create') {
            args.data = { ...args.data, organizationId };
          }

          return query(args);
        },
      },
    },
  });
};
