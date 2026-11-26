import Navbar from "@/components/Navbar";

export default function MoviesLayout({ children }: LayoutProps<"/movies">) {
  return (
    <div className="min-h-screen bg-[#101321] text-white">
      <Navbar />
      {children}
    </div>
  );
}
