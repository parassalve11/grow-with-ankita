import { redirect } from "next/navigation";
import ActionForm from "@/components/admin/ActionForm";
import { isAdmin } from "@/lib/auth";
import { login } from "../actions";
import "../admin.css";

export const metadata = { title: "Sign in | Grow With Ankita", robots: { index: false } };

export default async function Login() {
  if (await isAdmin()) redirect("/admin");
  return (
    <main className="admin login">
      <h1>Admin sign in</h1>
      <ActionForm action={login}>
        <label>Password<input type="password" name="password" autoComplete="current-password" required /></label>
        <button className="btn">Sign in</button>
      </ActionForm>
    </main>
  );
}
