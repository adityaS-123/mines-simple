import MinesGame from '@/components/MinesGame';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
      {/* Badass animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Matrix-like grid pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="grid grid-cols-20 grid-rows-20 h-full w-full">
            {[...Array(400)].map((_, i) => (
              <div key={i} className="border border-red-500/20"></div>
            ))}
          </div>
        </div>
        
        {/* Aggressive glowing orbs */}
        <div className="absolute -top-10 -left-10 w-96 h-96 bg-red-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute -bottom-10 -right-10 w-96 h-96 bg-orange-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-yellow-600 rounded-full mix-blend-screen filter blur-2xl opacity-8 animate-pulse animation-delay-4000"></div>
        
        {/* Diagonal lines for tech feel */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-red-500/30 to-transparent"></div>
          <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-orange-500/20 to-transparent"></div>
          <div className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-yellow-500/20 to-transparent"></div>
        </div>
      </div>
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-6xl font-black mb-6 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent drop-shadow-2xl tracking-wider">
            ⚡ MINES ⚡
          </h1>
          <p className="text-gray-300 text-xl font-bold tracking-wide">RISK EVERYTHING • FIND THE GEMS • AVOID DEATH</p>
          <div className="mt-4 text-sm text-red-400 font-semibold tracking-widest uppercase">
            High Stakes Gaming • Built for Warriors
          </div>
        </div>
        <MinesGame />
      </div>
    </div>
  );
}
