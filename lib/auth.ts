import { NextRequest } from 'next/server';

export interface AuthSession {
  userId: string;
  orgId: string;
  role: string;
}

/**
 * Placeholder for Auth Service (e.g., Clerk)
 * In a real app, this would use clerkClient or next-auth
 */
export async function getSession(req?: NextRequest): Promise<AuthSession | null> {
  // Logic to verify JWT and extract organizationId
  // For now, returning a mock session if in development
  if (process.env.NODE_ENV === 'development') {
    return {
      userId: '662615462fc1d0f5e1439011',
      orgId: '662615462fc1d0f5e1439012',
      role: 'admin',
    };
  }
  
  // Real implementation would check req.headers.get('Authorization')
  return null;
}

/**
 * Middleware to protect routes and ensure organization context
 */
export function validateOrgAccess(session: AuthSession | null) {
  if (!session || !session.orgId) {
    throw new Error('Unauthorized: No organization context found');
  }
  return session.orgId;
}
