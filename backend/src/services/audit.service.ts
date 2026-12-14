import type { Prisma } from '@prisma/client';
import { logger } from '../lib/logger.js';
import { prisma } from '../lib/prisma.js';
import { buildPaginated, resolvePagination } from '../lib/pagination.js';
import type { AuditLogDTO, Paginated } from '@festic/shared';

export interface AuditInput {
  action: string;
  entity: string;
  entityId?: string | null;
  actorId?: string | null;
  actorEmail?: string | null;
  metadata?: Record<string, unknown> | null;
  ip?: string | null;
  userAgent?: string | null;
}

/**
 * Writes an immutable audit trail entry.
 *
 * Auditing must never break the originating request, so failures are logged and
 * swallowed. Pass a transaction client to keep the entry atomic with the change
 * it describes.
 */
export const recordAudit = async (
  input: AuditInput,
  client: Prisma.TransactionClient | typeof prisma = prisma,
): Promise<void> => {
  try {
    await client.auditLog.create({
      data: {
        action: input.action,
        entity: input.entity,
        entityId: input.entityId ?? null,
        actorId: input.actorId ?? null,
        actorEmail: input.actorEmail ?? null,
        metadata: (input.metadata ?? undefined) as Prisma.InputJsonValue | undefined,
        ip: input.ip ?? null,
        userAgent: input.userAgent ?? null,
      },
    });
  } catch (error) {
    logger.error('Failed to write audit log', {
      action: input.action,
      entity: input.entity,
      error: error instanceof Error ? error.message : error,
    });
  }
};

export interface AuditQuery {
  page?: number;
  limit?: number;
  action?: string;
  entity?: string;
  actorId?: string;
}

export const listAuditLogs = async (query: AuditQuery): Promise<Paginated<AuditLogDTO>> => {
  const { page, limit, skip, take } = resolvePagination(query.page, query.limit ?? 25);

  const where: Prisma.AuditLogWhereInput = {
    ...(query.action ? { action: query.action } : {}),
    ...(query.entity ? { entity: query.entity } : {}),
    ...(query.actorId ? { actorId: query.actorId } : {}),
  };

  const [total, rows] = await prisma.$transaction([
    prisma.auditLog.count({ where }),
    prisma.auditLog.findMany({ where, orderBy: { createdAt: 'desc' }, skip, take }),
  ]);

  const items: AuditLogDTO[] = rows.map((row) => ({
    id: row.id,
    actorId: row.actorId,
    actorEmail: row.actorEmail,
    action: row.action,
    entity: row.entity,
    entityId: row.entityId,
    metadata: (row.metadata as Record<string, unknown> | null) ?? null,
    ip: row.ip,
    userAgent: row.userAgent,
    createdAt: row.createdAt.toISOString(),
  }));

  return buildPaginated(items, total, { page, limit });
};
