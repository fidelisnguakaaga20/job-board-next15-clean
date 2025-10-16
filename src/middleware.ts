import { authkitMiddleware } from '@workos-inc/authkit-nextjs';

export default authkitMiddleware({
  apiKey: process.env.WORKOS_API_KEY,
  clientId: process.env.WORKOS_CLIENT_ID,
  redirectUri: process.env.WORKOS_REDIRECT_URI,
  postAuthenticationRedirectUri: process.env.WORKOS_POST_SIGN_IN_REDIRECT_URI,
  postLogoutRedirectUri: process.env.WORKOS_POST_SIGN_OUT_REDIRECT_URI,
  unauthenticatedPaths: ['/', '/api/auth/callback'],
});

matcher: [
  '/',
  '/new-listing',
  '/new-listing/:orgId*',
  '/new-company',
  '/jobs/:orgId*',
  '/jobs/edit/:jobId*',
  '/show/:jobId*',
]



