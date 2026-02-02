import { Link } from '@tanstack/react-router'

export default function Header() {
  return (
    <header className="p-4 bg-white border-b border-gray-100 flex items-center justify-between sticky top-0 z-50">
      <Link to="/" className="text-xl font-black bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
        bookworth
      </Link>

      <nav className="flex gap-4">
        <Link 
          to="/scan" 
          className="px-3 py-1.5 rounded hover:bg-emerald-50 text-gray-600 hover:text-emerald-600 font-medium transition-colors"
          activeProps={{ className: "bg-emerald-50 text-emerald-600" }}
        >
          Scan
        </Link>
        <Link 
          to="/collection" 
          className="px-3 py-1.5 rounded hover:bg-emerald-50 text-gray-600 hover:text-emerald-600 font-medium transition-colors"
          activeProps={{ className: "bg-emerald-50 text-emerald-600" }}
        >
          Collection
        </Link>
      </nav>
    </header>
  )
}
