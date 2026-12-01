// src/app/page.tsx
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6">
      <div className="max-w-2xl text-center space-y-6">
        <span className="bg-blue-600/20 text-blue-400 px-4 py-1.5 rounded-full text-sm font-medium border border-blue-500/30">
          Next.js + FastAPI + AI Bootcamp
        </span>
        
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          अपना खुद का <span className="text-blue-500">AI Assistant</span> बनाएं
        </h1>
        
        <p className="text-slate-400 text-lg">
          यह हमारा पहला मॉडर्न फुल-स्टैक प्रोजेक्ट है, जो Tailwind CSS और Next.js App Router से बना है।
        </p>

        <div className="pt-4 space-x-2">
          <a 
            href="/chat" 
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition"
          >
            AI चैट शुरू करें →
          </a>

          <a 
            href="/about" 
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition"
          >
            About Project -→
          </a>
        </div>
      </div>
    </main>
  );
}
