import type { UserRole } from '@festic/shared';

/** The authenticated principal attached to a request by the authenticate middleware. */
export interface AuthContext {
  userId: string;
  sessionId: string;
  email: string;
  fullName: string;
  role: UserRole;
  /** Populated for ORGANISER accounts so ownership checks avoid extra queries. */
  organiserId: string | null;
  organiserStatus: string | null;
}

export interface AccessTokenPayload {
  sub: string;
  sid: string;
  role: UserRole;
  typ: 'access';
}

export interface RefreshTokenPayload {
  sub: string;
  sid: string;
  typ: 'refresh';
}
