export default function TestPage() {
  return (
    <div className="min-h-screen bg-black p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-4xl font-bold text-white">Tailwind CSS Test</h1>
        
        <div className="space-y-4">
          <p className="text-gray-400">If you can see colors and spacing, Tailwind is working.</p>
          
          <button className="px-6 py-3 bg-yellow-500 text-black rounded-lg font-medium hover:bg-yellow-400">
            Primary Button (Should be Yellow)
          </button>
          
          <button className="px-6 py-3 border-2 border-yellow-500 text-yellow-500 rounded-lg font-medium hover:bg-yellow-500 hover:text-black">
            Outline Button (Should have Yellow Border)
          </button>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-gray-900 rounded-lg">
              <p className="text-white">Card 1</p>
            </div>
            <div className="p-4 bg-gray-900 rounded-lg">
              <p className="text-white">Card 2</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
