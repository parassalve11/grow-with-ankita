import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { logout } from "../actions";
import "../admin.css";

export const metadata = { title: "Admin | Grow With Ankita", robots: { index: false } };

export default async function AdminLayout({ children }) {
  await requireAdmin();
  return (
    <div className="admin">
      <header>
        <nav aria-label="Admin">
          <Link href="/admin">VIP requests</Link>
          <Link href="/admin/course">Course</Link>
          <Link href="/admin/testimonials">Testimonials</Link>
          <Link href="/admin/links">Links</Link>
        </nav>
        <a href="/" target="_blank">View website</a>
        <form action={logout}><button className="plain">Sign out</button></form>
      </header>
      <main>{children}</main>
    </div>
  );
}
