import { cookies } from "next/headers";

export type Role = "owner" | "member";

export interface User {
  id: string;
  email: string;
  role: Role;
  name: string;
  workspaceId: string;
  workspaceName: string;
}

export const SEEDED_USERS: Record<string, User> = {
  "developer@example.com": {
    id: "user-1",
    email: "developer@example.com",
    role: "owner",
    name: "Dev Lead",
    workspaceId: "ws-algo-corp",
    workspaceName: "AlgoCorp",
  },
  "analyst@example.com": {
    id: "user-2",
    email: "analyst@example.com",
    role: "member",
    name: "SEO Analyst",
    workspaceId: "ws-algo-corp",
    workspaceName: "AlgoCorp",
  },
};

const SESSION_COOKIE_NAME = "schema_qa_test_session";

export function getSessionData(): User | null {
  const cookieStore = cookies();
  const sessionValue = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!sessionValue) return null;
  
  if (SEEDED_USERS[sessionValue]) {
    return SEEDED_USERS[sessionValue];
  }
  return null;
}

export function setSession(email: string) {
  const cookieStore = cookies();
  cookieStore.set(SESSION_COOKIE_NAME, email, {
    path: "/",
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
}

export function clearSession() {
  const cookieStore = cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export function isAuthenticated(): boolean {
  return getSessionData() !== null;
}
