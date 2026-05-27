import { PrismaClient } from '@prisma/client';

// 전역 객체에 PrismaClient를 캐싱하여 Hot Reload 시 커넥션 누수 방지
const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
    globalForPrisma.prisma ||
    new PrismaClient({
        log: ['warn', 'error'],
    });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;