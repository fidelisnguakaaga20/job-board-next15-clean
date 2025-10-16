import { handleAuth } from "@workos-inc/authkit-nextjs";

// export function GET() {
//     return Response.json('ok2');
// }

export const GET = handleAuth();