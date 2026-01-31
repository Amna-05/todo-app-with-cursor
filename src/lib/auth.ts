import { SignJWT, jwtVerify } from "jose";
import { findUserByEmail, simpleHash, createUser } from "./localStorageUsers";
import type { User } from "./types";

const TOKEN_KEY = "todo_token";

type JwtPayload = {
  id: string;
  username: string;
  email: string;
};

const JWT_SECRET =
  process.env.NEXT_PUBLIC_JWT_SECRET || "dev-insecure-secret-change-me";

const getSecretKey = () => {
  return new TextEncoder().encode(JWT_SECRET);
};

export type AuthUser = Pick<User, "id" | "username" | "email">;

export async function signup(username: string, email: string, password: string): Promise<AuthUser> {
  // #region agent log
  if(typeof window!=='undefined'){fetch('http://127.0.0.1:7242/ingest/8968f0ae-64e8-4564-9df6-a34e10bd78ad',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'auth.ts:signup',message:'signup entry',data:{username,email},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'})}).catch(()=>{});}
  // #endregion
  const user = createUser(username, email, password);
  // #region agent log
  if(typeof window!=='undefined'){fetch('http://127.0.0.1:7242/ingest/8968f0ae-64e8-4564-9df6-a34e10bd78ad',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'auth.ts:signup',message:'After createUser',data:{userId:user.id},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'})}).catch(()=>{});}
  // #endregion
  const token = await createToken(user);
  // #region agent log
  if(typeof window!=='undefined'){fetch('http://127.0.0.1:7242/ingest/8968f0ae-64e8-4564-9df6-a34e10bd78ad',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'auth.ts:signup',message:'After createToken',data:{tokenLength:token?.length,tokenPrefix:token?.substring(0,20)},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'})}).catch(()=>{});}
  // #endregion
  if (typeof window !== "undefined") {
    window.localStorage.setItem(TOKEN_KEY, token);
  }
  return { id: user.id, username: user.username, email: user.email };
}

export async function login(email: string, password: string): Promise<AuthUser> {
  const user = findUserByEmail(email);
  if (!user) {
    throw new Error("Invalid credentials");
  }
  const hash = simpleHash(password);
  if (hash !== user.passwordHash) {
    throw new Error("Invalid credentials");
  }
  const token = await createToken(user);
  if (typeof window !== "undefined") {
    window.localStorage.setItem(TOKEN_KEY, token);
  }
  return { id: user.id, username: user.username, email: user.email };
}

export function logout() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(TOKEN_KEY);
}

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(TOKEN_KEY);
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const token = getToken();
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    return {
      id: payload.id as string,
      username: payload.username as string,
      email: payload.email as string,
    };
  } catch {
    return null;
  }
}

async function createToken(user: User): Promise<string> {
  // #region agent log
  if(typeof window!=='undefined'){fetch('http://127.0.0.1:7242/ingest/8968f0ae-64e8-4564-9df6-a34e10bd78ad',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'auth.ts:createToken',message:'createToken entry',data:{userId:user.id,jwtSecretType:typeof JWT_SECRET,jwtSecretLength:JWT_SECRET?.length},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'})}).catch(()=>{});}
  // #endregion
  try {
    // #region agent log
    if(typeof window!=='undefined'){fetch('http://127.0.0.1:7242/ingest/8968f0ae-64e8-4564-9df6-a34e10bd78ad',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'auth.ts:createToken',message:'Before SignJWT',data:{},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'})}).catch(()=>{});}
    // #endregion
    const token = await new SignJWT({
      id: user.id,
      username: user.username,
      email: user.email,
    })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("7d")
      .sign(getSecretKey());
    // #region agent log
    if(typeof window!=='undefined'){fetch('http://127.0.0.1:7242/ingest/8968f0ae-64e8-4564-9df6-a34e10bd78ad',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'auth.ts:createToken',message:'After SignJWT - success',data:{tokenLength:token?.length},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'})}).catch(()=>{});}
    // #endregion
    return token;
  } catch (err) {
    // #region agent log
    if(typeof window!=='undefined'){fetch('http://127.0.0.1:7242/ingest/8968f0ae-64e8-4564-9df6-a34e10bd78ad',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'auth.ts:createToken',message:'SignJWT error',data:{errorType:err?.constructor?.name,errorMessage:err instanceof Error?err.message:String(err)},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'})}).catch(()=>{});}
    // #endregion
    throw err;
  }
}


