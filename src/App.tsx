import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

function App() {
  return (
    <main className="min-h-screen bg-black text-white">
      <header className="border-b border-zinc-800">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <h1 className="text-3xl font-bold text-red-500">CineSpoilerS</h1>

          <Button>Buy Tickets</Button>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <h2 className="mb-8 text-4xl font-bold">Now Playing</h2>

        <div className="grid gap-6 md:grid-cols-3">
          {[1, 2, 3].map((movie) => (
            <Card key={movie} className="overflow-hidden bg-zinc-950">
              <div className="h-72 bg-gradient-to-br from-red-600 to-red-900" />

              <CardContent className="p-4">
                <Badge className="mb-3">Action</Badge>

                <h3 className="mb-2 text-xl font-bold">Movie {movie}</h3>

                <p className="mb-4 text-zinc-400">Example movie description.</p>

                <Button className="w-full">Select Showtime</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;
