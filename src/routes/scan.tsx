import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/scan')({
  component: ScanPage,
})

function ScanPage() {
  const [scanning, setScanning] = useState(false)
  const [result, setResult] = useState<null | { title: string; author: string; value: number }>(null)

  const handleScan = () => {
    setScanning(true)
    setResult(null)
    // Simulate AI vision delay
    setTimeout(() => {
      setScanning(false)
      setResult({
        title: "The Pragmatic Programmer",
        author: "Andy Hunt & Dave Thomas",
        value: 45.00
      })
    }, 2000)
  }

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-8">Scan a Book</h2>

      <div className="bg-gray-100 border-4 border-dashed border-gray-300 rounded-3xl aspect-[4/3] flex flex-col items-center justify-center relative overflow-hidden">
        {scanning ? (
          <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
            <div className="text-emerald-400 font-mono text-xl animate-pulse">
              ANALYZING COVER...
            </div>
          </div>
        ) : result ? (
          <div className="bg-white p-8 rounded-xl shadow-lg text-center space-y-4 max-w-sm">
            <div className="text-5xl">📕</div>
            <div>
              <h3 className="text-xl font-bold">{result.title}</h3>
              <p className="text-gray-500">{result.author}</p>
            </div>
            <div className="text-2xl font-bold text-emerald-600">
              ${result.value.toFixed(2)}
            </div>
            <button 
              onClick={() => setResult(null)}
              className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 w-full"
            >
              Scan Another
            </button>
          </div>
        ) : (
          <button
            onClick={handleScan}
            className="group flex flex-col items-center gap-4"
          >
            <div className="w-20 h-20 rounded-full bg-emerald-500 text-white flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition-transform">
              📸
            </div>
            <span className="text-gray-500 font-medium">Tap to Snap</span>
          </button>
        )}
      </div>

      <div className="mt-8">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Debug Controls</h3>
        <div className="flex gap-2">
          <button onClick={handleScan} className="px-3 py-1 bg-gray-200 text-sm rounded">Simulate Scan</button>
        </div>
      </div>
    </div>
  )
}
