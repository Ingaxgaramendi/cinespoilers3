import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <header className="border-b border-zinc-800 bg-black">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <h1 className="text-xl font-bold text-red-500">CineSpoilerS</h1>

        {/* Links */}
        <div className="flex items-center gap-2">
          <Button variant="ghost">Popular</Button>
          <Button variant="ghost">Top Rated</Button>
          <Button>Buy Tickets</Button>
        </div>
      </div>
    </header>
  );
}
