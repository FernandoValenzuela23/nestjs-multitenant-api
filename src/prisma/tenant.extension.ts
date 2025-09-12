import { Prisma } from '@prisma/client';

export function tenantExtension(tenantId?: string) {
  return Prisma.defineExtension({
    name: 'tenantScope',
    query: {
      product: {
        async findMany({ args, query }) {
          if (!tenantId) return query(args);
          args = args ?? {};
          args.where = { AND: [{ tenantId }, args.where ?? {}] };
          return query(args);
        },
        async create({ args, query }) {
          if (!tenantId) return query(args);
          args = args ?? {};
          args.data = {name: args.data.name, price: args.data.price, id: args.data.id, tenantId: tenantId};
          return query(args);
        },
      },
      // 👉 you can add other models here (user, orders, etc.)
    },
  });
}

