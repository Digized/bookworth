import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/collection')({
  component: CollectionPage,
})

const MOCK_COLLECTION = [
  { id: 1, title: "Clean Code", author: "Robert C. Martin", value: 35.00, cover: "🟦" },
  { id: 2, title: "Zero to One", author: "Peter Thiel", value: 12.50, cover: "🟨" },
  { id: 3, title: "Dune", author: "Frank Herbert", value: 18.00, cover: "🟧" },
  { id: 4, title: "Neuromancer", author: "William Gibson", value: 14.00, cover: "⬛" },
  { id: 5, title: "Snow Crash", author: "Neal Stephenson", value: 16.50, cover: "⬜" },
]

function CollectionPage() {
  const totalValue = MOCK_COLLECTION.reduce((sum, book) => sum + book.value, 0)

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-bold">My Collection</h2>
          <p className="text-gray-500">{MOCK_COLLECTION.length} books</p>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-500 uppercase tracking-wider">Total Value</div>
          <div className="text-3xl font-mono font-bold text-emerald-600">
            ${totalValue.toFixed(2)}
          </div>
        </div>
      </div>

      <div className="grid gap-4">
        {MOCK_COLLECTION.map(book => (
          <div key={book.id} className="flex items-center gap-6 p-4 bg-white border border-gray-100 rounded-xl hover:shadow-md transition-shadow">
            <div className="w-16 h-20 bg-gray-100 rounded flex items-center justify-center text-3xl shadow-sm">
              {book.cover}
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-lg leading-tight">{book.title}</h3>
              <p className="text-gray-500">{book.author}</p>
            </div>
            <div className="text-right">
              <div className="font-bold text-lg">${book.value.toFixed(2)}</div>
              <button className="text-sm text-blue-600 hover:underline font-medium mt-1">
                Sell on Marketplace
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
