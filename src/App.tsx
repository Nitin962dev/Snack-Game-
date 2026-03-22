import { motion } from 'motion/react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Gamepad2, Music as MusicIcon, Sparkles } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-neon-blue overflow-hidden relative flex flex-col font-sans">
      <div className="scanline pointer-events-none" />
      
      {/* Noise Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat" />

      {/* Background Glitch Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none overflow-hidden">
        <div className="absolute top-[5%] left-[2%] text-[240px] font-display text-neon-pink/20 select-none glitch-text" data-text="CRITICAL">CRITICAL</div>
        <div className="absolute bottom-[5%] right-[2%] text-[180px] font-display text-neon-blue/20 select-none glitch-text" data-text="FAILURE">FAILURE</div>
        <div className="absolute top-[40%] right-[10%] text-[80px] font-display text-white/10 select-none -rotate-90">OVERRIDE</div>
      </div>
      
      {/* Header */}
      <header className="p-4 flex justify-between items-center border-b-2 border-neon-blue shadow-[0_0_15px_rgba(0,255,255,0.3)] backdrop-blur-md z-10 bg-black/80">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 border-2 border-neon-pink flex items-center justify-center shadow-[0_0_15px_#ff00ff] bg-black">
            <Gamepad2 className="text-neon-pink" size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-display tracking-tighter neon-text-blue glitch-text" data-text="VOID_CORE_V1">VOID_CORE_V1</h1>
            <p className="text-[10px] text-neon-pink uppercase tracking-[0.5em] font-display">AUTH_STATUS: VERIFIED</p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-12 text-[10px] font-display tracking-[0.4em]">
          <span className="hover:text-neon-pink cursor-pointer transition-all hover:skew-x-12">UPLINK</span>
          <span className="hover:text-neon-pink cursor-pointer transition-all hover:skew-x-12">ARCHIVE</span>
          <span className="hover:text-neon-pink cursor-pointer transition-all hover:skew-x-12">TERMINAL</span>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex flex-col items-end">
            <span className="text-[8px] text-neon-pink uppercase font-display opacity-70">SIGNAL_STRENGTH</span>
            <span className="text-sm text-neon-green font-display glitch-text" data-text="MAXIMUM">MAXIMUM</span>
          </div>
          <div className="w-4 h-4 bg-neon-green shadow-[0_0_15px_#00ff00] animate-pulse" />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col lg:flex-row items-center justify-center p-8 gap-16 z-10">
        
        {/* Left Side - Info/Stats (Desktop only) */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden xl:flex flex-col gap-10 w-72"
        >
          <div className="p-6 border-2 border-neon-blue/20 bg-black/40 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-neon-blue/50" />
            <h2 className="text-2xl font-display neon-text-pink leading-tight mb-4 glitch-text" data-text="INPUT_REQUIRED">
              INPUT_REQUIRED
            </h2>
            <p className="text-xs font-display opacity-60 leading-relaxed">
              &gt; INITIALIZING_SEQUENCE...<br/>
              &gt; AUDIO_LINK_ESTABLISHED<br/>
              &gt; AWAITING_OPERATOR_COMMAND
            </p>
          </div>
        </motion.div>

        {/* Center - Game */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative p-2 border-4 border-neon-pink shadow-[0_0_20px_#ff00ff]"
        >
          <SnakeGame />
        </motion.div>

        {/* Right Side - Music Player */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-8"
        >
          <div className="flex items-center gap-3 text-xs font-display text-neon-pink mb-[-16px] ml-2 glitch-text" data-text="SIGNAL_DETECTED">
            <MusicIcon size={16} /> SIGNAL_DETECTED
          </div>
          <MusicPlayer />
          
          {/* Social/Status Card */}
          <div className="p-5 border-2 border-neon-blue/30 bg-black/60 flex items-center justify-between font-display">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 border border-neon-blue overflow-hidden p-1">
                <img src="https://picsum.photos/seed/glitch/40/40" alt="Avatar" referrerPolicy="no-referrer" className="grayscale contrast-150" />
              </div>
              <div>
                <p className="text-xs text-neon-blue">ID: ENTITY_01</p>
                <p className="text-[8px] text-neon-pink opacity-60">CLASS: SPECTER</p>
              </div>
            </div>
            <div className="text-xs text-neon-blue border border-neon-blue p-1">LVL_99</div>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="p-4 border-t-2 border-neon-blue/20 flex justify-between items-center text-[10px] font-display tracking-[0.2em] bg-black/50">
        <div className="glitch-text" data-text="©_2026_VOID_OS">©_2026_VOID_OS</div>
        <div className="flex gap-8">
          <span className="text-neon-pink">PING: 0.001MS</span>
          <span className="text-neon-blue">HZ: 144</span>
          <span className="opacity-40">BUILD_X_77</span>
        </div>
      </footer>
    </div>
  );
}
