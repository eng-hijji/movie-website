export default function MoviesLayout({ children }: LayoutProps<"/movies">) {
  return (
    <div className="min-h-screen bg-[#101321] text-white">
      {children}
    </div>
  );
}
