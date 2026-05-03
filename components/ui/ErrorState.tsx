export default function ErrorState({ message }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-8">
      <div className="w-12 h-12 rounded-full bg-red-900/30 flex items-center justify-center mb-4">
        <span className="text-2xl">⚠️</span>
      </div>
      <h3 className="text-white font-medium mb-1">Something went wrong</h3>
      <p className="text-gray-400 text-sm">{message || 'Please try again later.'}</p>
    </div>
  )
}