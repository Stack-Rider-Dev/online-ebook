import { jwtVerify, errors as joseErrors } from 'jose';

// Define the structure of your token payload
interface TokenPayload {
  role: 'admin' | 'user';
}

function isTokenPayload(payload: any): payload is TokenPayload {
  return (
    typeof payload === 'object' &&
    payload !== null &&
    'role' in payload &&
    (payload.role === 'admin' || payload.role === 'user')
  );
}

export default async function verifyToken(token: string): Promise<{
  role: 'admin' | 'user' | null;
  valid: boolean;
  expired: boolean;
}> {
  try {
    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(process.env.TOKEN_SECRET)
    );

    console.log("Decoded Token:", payload);

    if (isTokenPayload(payload)) {
      return { role: payload.role, valid: true, expired: false };
    } else {
      console.warn("Invalid token payload structure");
      return { role: null, valid: false, expired: false };
    }
  } catch (error: any) {
    if (error instanceof joseErrors.JWTExpired) {
      console.error("Token has expired");
      return { role: null, valid: false, expired: true };
    }

    console.error("Token verification error:", error);
    return { role: null, valid: false, expired: false };
  }
}
