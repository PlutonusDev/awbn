"use server";

import { redirect } from "next/navigation";
import { checkPassword, createSession } from "@/lib/auth";

export type LoginState = {
  error?: string;
};

export async function login(
  _prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  const password = String(formData.get("password") ?? "");
  const from = String(formData.get("from") ?? "/admin");

  if (!checkPassword(password)) {
    return { error: "That password isn't right. Please try again." };
  }

  await createSession();
  redirect(from.startsWith("/admin") && from !== "/admin/login" ? from : "/admin");
}
