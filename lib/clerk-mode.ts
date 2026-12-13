/** Clerk handles sign-up, sign-in and password reset when both keys are set; otherwise the built-in login is used. */
export const CLERK_ON = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && process.env.CLERK_SECRET_KEY)

/** Client-safe check (only the publishable key is visible in the browser). */
export const CLERK_PUBLIC = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY)
