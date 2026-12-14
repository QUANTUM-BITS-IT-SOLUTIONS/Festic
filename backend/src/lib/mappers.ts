import type { Organiser, User, UserProfile } from '@prisma/client';
import type { OrganiserDTO, ProfileDTO, UserDTO } from '@festic/shared';

/** Shared presentation mappers so every route returns identically shaped DTOs. */

const iso = (value: Date | null | undefined): string | null => (value ? value.toISOString() : null);

export const toProfileDTO = (user: User, profile: UserProfile): ProfileDTO => ({
  id: profile.id,
  fullName: user.fullName,
  email: user.email,
  phone: user.phone,
  avatarUrl: user.avatarUrl,
  city: profile.city,
  bio: profile.bio,
  dateOfBirth: iso(profile.dateOfBirth),
  emailNotifications: profile.emailNotifications,
  marketingEmails: profile.marketingEmails,
  eventReminders: profile.eventReminders,
});

export const toOrganiserDTO = (
  organiser: Organiser,
  owner?: Pick<User, 'id' | 'fullName' | 'email'> | null,
): OrganiserDTO => ({
  id: organiser.id,
  userId: organiser.userId,
  businessName: organiser.businessName,
  legalName: organiser.legalName,
  description: organiser.description,
  status: organiser.status,
  logoUrl: organiser.logoUrl,
  website: organiser.website,
  contactEmail: organiser.contactEmail,
  contactPhone: organiser.contactPhone,
  gstin: organiser.gstin,
  pan: organiser.pan,
  address: organiser.address,
  city: organiser.city,
  state: organiser.state,
  postalCode: organiser.postalCode,
  rejectionReason: organiser.rejectionReason,
  approvedAt: iso(organiser.approvedAt),
  commissionPercent: organiser.commissionPercent,
  createdAt: organiser.createdAt.toISOString(),
  owner: owner ? { id: owner.id, fullName: owner.fullName, email: owner.email } : null,
});

export type UserWithRelations = User & {
  profile?: UserProfile | null;
  organiser?: Organiser | null;
};

export const toUserDTO = (user: UserWithRelations): UserDTO => ({
  id: user.id,
  fullName: user.fullName,
  email: user.email,
  phone: user.phone,
  role: user.role,
  status: user.status,
  avatarUrl: user.avatarUrl,
  emailVerifiedAt: iso(user.emailVerifiedAt),
  lastLoginAt: iso(user.lastLoginAt),
  createdAt: user.createdAt.toISOString(),
  profile: user.profile ? toProfileDTO(user, user.profile) : null,
  organiser: user.organiser ? toOrganiserDTO(user.organiser) : null,
});

/** Safe public projection of a user, used wherever only identity is needed. */
export const toUserRef = (user: Pick<User, 'id' | 'fullName' | 'email'>) => ({
  id: user.id,
  fullName: user.fullName,
  email: user.email,
});
