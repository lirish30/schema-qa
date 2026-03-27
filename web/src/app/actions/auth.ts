"use server";

import { cookies } from "next/headers";
import { SEEDED_USERS } from "@/lib/auth";
import { redirect } from "next/navigation";

const SESSION_COOKIE_NAME = "schema_qa_test_session";

export async function loginAction(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const callbackUrl = formData.get("callbackUrl") as string || "/app/overview";

  // Mock validation
  if (password !== "dev12345" || !SEEDED_USERS[email]) {
    return { error: "Invalid credentials" };
  }

  // Set cookie
  cookies().set(SESSION_COOKIE_NAME, email, {
    path: "/",
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });

  redirect(callbackUrl);
}

export async function logoutAction() {
  cookies().delete(SESSION_COOKIE_NAME);
  redirect("/login");
}
