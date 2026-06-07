import NavBar from "@/components/NavBar";
import AuthProvider from "@/components/AuthProvider";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <NavBar />
      {children}
    </AuthProvider>
  );
}
