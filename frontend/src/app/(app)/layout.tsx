import AppShell from "@/components/layout/AppShell";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-50 bg-slate-50">
      <AppShell>{children}</AppShell>
    </div>
  );
}