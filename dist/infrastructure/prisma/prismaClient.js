"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPrismaClient = getPrismaClient;
const client_1 = require("@prisma/client");
const globalForPrisma = globalThis;
/**
 * Shared Prisma client (avoids exhausting connections in dev hot-reload).
 */
function getPrismaClient() {
    if (!globalForPrisma.prisma) {
        globalForPrisma.prisma = new client_1.PrismaClient();
    }
    return globalForPrisma.prisma;
}
//# sourceMappingURL=prismaClient.js.map