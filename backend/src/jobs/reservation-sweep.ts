import { RESERVATION_SWEEP_INTERVAL_MS } from '../config/constants.js';
import { logger } from '../lib/logger.js';
import { prisma } from '../lib/prisma.js';
import { releaseReserved } from '../services/inventory.service.js';

let timer: NodeJS.Timeout | null = null;

/**
 * Fails checkout holds that were never paid for and returns their reserved
 * inventory to the pool.
 *
 * Each booking is claimed with a conditional UPDATE (`status: PENDING`) so two
 * sweepers racing over the same row cannot release the same seats twice.
 */
export const sweepExpiredHolds = async (): Promise<number> => {
  const expired = await prisma.booking.findMany({
    where: { status: 'PENDING', expiresAt: { lt: new Date() } },
    select: { id: true, items: { select: { ticketTypeId: true, quantity: true } } },
    orderBy: { expiresAt: 'asc' },
    take: 100,
  });

  let released = 0;

  for (const booking of expired) {
    try {
      const claimed = await prisma.$transaction(async (tx) => {
        const claim = await tx.booking.updateMany({
          where: { id: booking.id, status: 'PENDING' },
          data: { status: 'FAILED' },
        });

        if (claim.count === 0) return false;

        for (const item of booking.items) {
          await releaseReserved(tx, item.ticketTypeId, item.quantity);
        }

        await tx.payment.updateMany({
          where: { bookingId: booking.id, status: { in: ['CREATED', 'PENDING', 'AUTHORIZED'] } },
          data: { status: 'FAILED', failureReason: 'Checkout hold expired before payment completed.' },
        });

        return true;
      });

      if (claimed) released += 1;
    } catch (error) {
      logger.error('Failed to expire booking hold', {
        bookingId: booking.id,
        error: error instanceof Error ? error.message : error,
      });
    }
  }

  if (released > 0) logger.info(`released ${released} expired booking hold(s)`);
  return released;
};

export const startReservationSweep = (): void => {
  if (timer) return;

  timer = setInterval(() => {
    void sweepExpiredHolds().catch((error) =>
      logger.error('Reservation sweep failed', { error: error instanceof Error ? error.message : error }),
    );
  }, RESERVATION_SWEEP_INTERVAL_MS);

  // Never hold the process open just for the scheduler.
  timer.unref();
  logger.info(`reservation sweep started (every ${RESERVATION_SWEEP_INTERVAL_MS / 1000}s)`);
};

export const stopReservationSweep = (): void => {
  if (!timer) return;
  clearInterval(timer);
  timer = null;
};
