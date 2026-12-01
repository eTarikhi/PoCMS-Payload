/**
 * `Users` authentication collection (`slug: 'users'`, registered at `admin.user` in `payload.config.ts`).
 *
 * Combines Payload's built-in email/password authentication (`lockTime`, `maxLoginAttempts`) with:
 * - `resilientJwtStrategy`: custom JWT cookie verification tolerating duplicate `payload-token` cookies
 *   and brief read-replica session lag immediately after login.
 * - Role-based access control (`roles` relationship + virtual `permissions` field computed in `afterRead`
 *   via `computePermissions`), where `access.admin` requires at least one assigned role (`hasAnyRole`).
 * - Last-administrator safety hooks (`keepAnAdministrator`, `keepAnAdministratorOnDelete`) so the CMS
 *   can never be locked out without a full-access Administrator account.
 *
 * @see https://payloadcms.com/docs/authentication/overview
 */

import type { CollectionConfig } from 'payload'

import { hasAnyRole, isAdmin } from '../access/permissions'
import {
  adminsOnly,
  adminsOnlyField,
  adminsOrSelf,
  assignRolesOnCreate,
  computePermissions,
  keepAnAdministrator,
  keepAnAdministratorOnDelete,
} from '../access/roles'
import {
  clearRecentSessionAfterLogout,
  recordRecentSessionAfterLogin,
  resilientJwtStrategy,
} from '../auth/resilientJwtStrategy'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    group: 'Admin',
    useAsTitle: 'email',
    defaultColumns: ['email', 'name', 'roles', 'updatedAt'],
    description:
      'People who can sign in to this admin. Administrators manage users and their roles.',
    // Everyone else manages their own account from the account menu; the list is for admins.
    hidden: ({ user }) => !isAdmin(user),
  },
  auth: {
    maxLoginAttempts: 5,
    lockTime: 600_000, // 10-minute account lockout after 5 consecutive failed sign-in attempts
    strategies: [resilientJwtStrategy],
  },
  access: {
    // The admin panel needs at least one role (ADR 0011); REST and GraphQL logins still work.
    admin: ({ req }) => hasAnyRole(req.user),
    read: adminsOrSelf,
    create: adminsOnly,
    update: adminsOrSelf,
    delete: adminsOnly,
    unlock: adminsOnly,
  },
  hooks: {
    beforeChange: [assignRolesOnCreate, keepAnAdministrator],
    beforeDelete: [keepAnAdministratorOnDelete],
    afterLogin: [recordRecentSessionAfterLogin],
    afterLogout: [clearRecentSessionAfterLogout],
  },
  fields: [
    // Email is added by `auth: true`.
    {
      name: 'name',
      type: 'text',
      admin: { description: 'Display name, used in the dashboard greeting.' },
    },
    {
      name: 'roles',
      type: 'relationship',
      relationTo: 'roles',
      hasMany: true,
      access: {
        create: adminsOnlyField,
        update: adminsOnlyField,
      },
      admin: {
        position: 'sidebar',
        description:
          'What this person may do; with several roles the highest access wins. Define roles under Admin › Roles.',
      },
    },
    {
      // Effective permissions, merged from the roles on every read (src/access/roles.ts), so access
      // checks and the admin UI read `user.permissions` without loading roles themselves.
      name: 'permissions',
      type: 'json',
      virtual: true,
      access: { create: () => false, update: () => false },
      admin: { hidden: true },
      hooks: { afterRead: [computePermissions] },
    },
  ],
}
