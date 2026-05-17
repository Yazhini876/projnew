import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyToken } from "./auth";

export async function requireAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token");

  if (!token || !verifyToken(token.value)) {
    redirect("/admin-login");
  }
}
