import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

export default function MainframeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen bg-[#efe9dd]">
      <div className="max-w-[960px] mx-auto w-full border-x border-[var(--border)] bg-[var(--frame-bg)]">
        <Nav />
        <main>{children}</main>
        <Footer />
      </div>
    </div>
  );
}
