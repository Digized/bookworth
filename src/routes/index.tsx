import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-6xl font-black tracking-tighter bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
          bookworth
        </h1>
        <p className="text-xl text-gray-500 font-medium">
          SteamDB for your physical library.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Link
          to="/scan"
          className="group p-8 border-2 border-emerald-100 rounded-2xl hover:border-emerald-500 hover:shadow-xl transition-all bg-white"
        >
          <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">📸</div>
          <h3 className="text-2xl font-bold text-gray-900">Scan Books</h3>
          <p className="text-gray-500 mt-2">
            Take a photo of a shelf or single book to identify and value it.
          </p>
        </Link>

        <Link
          to="/collection"
          className="group p-8 border-2 border-blue-100 rounded-2xl hover:border-blue-500 hover:shadow-xl transition-all bg-white"
        >
          <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">📚</div>
          <h3 className="text-2xl font-bold text-gray-900">My Collection</h3>
          <p className="text-gray-500 mt-2">
            Manage your library, track value, and find buyers.
          </p>
        </Link>
      </div>
    </div>
  )
}
