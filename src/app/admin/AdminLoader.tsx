"use client";

import dynamic from "next/dynamic";

// The editor depends on browser storage and never needs server rendering.
const AdminApp = dynamic(
  () => import("@/admin/AdminApp").then((module) => module.AdminApp),
  { ssr: false },
);

export function AdminLoader() {
  return <AdminApp />;
}
