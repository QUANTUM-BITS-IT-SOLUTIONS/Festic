import { prisma, type TransactionClient } from '../lib/prisma.js';

/**
 * Inventory primitives.
 *
 * Counters live on `TicketInventory` and are only ever changed with conditional
 * UPDATE statements inside a transaction, which is what makes simultaneous
 * checkouts unable to oversell the last ticket. The unguarded reserve/commit
 * side is added alongside the booking engine; releasing a hold is needed here so
 * expired checkouts always return their seats to the pool.
 */

export const releaseReserved = async (
  client: TransactionClient | typeof prisma,
  ticketTypeId: string,
  quantity: number,
): Promise<void> => {
  if (quantity <= 0) return;

  await client.ticketInventory.updateMany({
    where: { ticketTypeId, reserved: { gte: quantity } },
    data: { reserved: { decrement: quantity } },
  });
};
