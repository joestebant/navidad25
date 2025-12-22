"use client";
import { useState } from 'react';
import { songs } from './data/songs';
interface Song {
  id: string;
  title: string;
  category: string;
  content: string;
}

export default function SongbookApp() {
  const [search, setSearch] = useState("");
  // 2. Ajustamos el estado para aceptar el tipo Song
  const [selectedSong, setSelectedSong] = useState<Song | null>(null);
  const [fontSize, setFontSize] = useState(18);

  const filteredSongs = songs.filter(song =>
    song.title.toLowerCase().includes(search.toLowerCase()) ||
    song.id?.toLowerCase().includes(search.toLowerCase())
  );

  const formatContent = (text: string) => {
    return text.split('\n').map((line, index) => {
      // Títulos de canción [ Canción ] en verde esmeralda
      if (line.trim().startsWith('[') && line.trim().endsWith(']')) {
        return (
          <div key={index} className="mt-10 mb-4 text-emerald-400 font-bold border-b border-emerald-400/20 pb-2 tracking-wider uppercase text-sm">
            {line.replace('[', '').replace(']', '')}
          </div>
        );
      }

      // Coro o Estrofa en rojo y negrita
      const lowerLine = line.toLowerCase().trim();
      if (lowerLine.startsWith('coro:') || lowerLine.startsWith('estrofa')) {
        return (
          <div key={index} className="mt-6 mb-2 text-red-500 font-black uppercase tracking-wider text-xs">
            {line.trim()}
          </div>
        );
      }

      // Línea de texto normal
      return (
        <p key={index} className="mb-1.5 opacity-90 leading-relaxed">
          {line}
        </p>
      );
    });
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 font-sans selection:bg-red-500/30">
      {/* Fondo decorativo */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-red-900/20 rounded-full blur-[120px]" />
        <div className="absolute top-[20%] -right-[10%] w-[30%] h-[30%] bg-emerald-900/20 rounded-full blur-[100px]" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-30 backdrop-blur-md bg-[#0f172a]/80 border-b border-white/10 px-6 py-8 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-red-400 to-emerald-400 bg-clip-text text-transparent mb-2">
          Navidad 2025
        </h1>
        <p className="text-slate-400 text-sm font-medium uppercase tracking-widest mb-6 italic">IMPCH Villa Alemana</p>

        <div className="max-w-md mx-auto relative group">
          <input
            type="text"
            placeholder="Buscar por número o nombre..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 pl-12 outline-none focus:ring-2 focus:ring-red-500/50 transition-all text-lg"
            onChange={(e) => setSearch(e.target.value)}
          />
          <span className="absolute left-4 top-1/2 -translate-y-1/2 opacity-40">🔍</span>
        </div>
      </header>

      {/* Lista de Canciones */}
      <main className="max-w-2xl mx-auto p-6 relative z-10">
        <div className="grid gap-4">
          {filteredSongs.map((song) => (
            <div
              key={song.id}
              onClick={() => setSelectedSong(song)}
              className="group bg-white/5 hover:bg-white/10 border border-white/10 p-5 rounded-2xl cursor-pointer transition-all active:scale-95 flex justify-between items-center"
            >
              <div>
                <span className="inline-block px-2 py-0.5 rounded-md bg-red-500/10 text-red-400 text-[10px] font-bold uppercase mb-2">
                  {song.category}
                </span>
                <h3 className="text-xl font-semibold text-slate-200 group-hover:text-white">
                  {song.title}
                </h3>
              </div>
              <span className="text-2xl opacity-0 group-hover:opacity-100 transition-opacity">→</span>
            </div>
          ))}
        </div>
      </main>

      {/* Visor de Canción */}
      {selectedSong && (
        <div className="fixed inset-0 z-50 bg-[#0f172a] flex flex-col animate-in fade-in slide-in-from-bottom-8 duration-300">
          <div className="p-4 border-b border-white/10 flex justify-between items-center bg-[#1e293b]">
            <button onClick={() => setSelectedSong(null)} className="px-4 py-2 text-slate-300 font-bold">← Volver</button>
            <div className="flex gap-4 items-center bg-black/40 rounded-full px-4 py-2">
              <button onClick={() => setFontSize(Math.max(14, fontSize - 2))} className="text-xl font-bold px-2 text-red-400 active:scale-125 transition-transform">A-</button>
              <span className="text-sm font-mono text-slate-400">{fontSize}</span>
              <button onClick={() => setFontSize(Math.min(42, fontSize + 2))} className="text-xl font-bold px-2 text-emerald-400 active:scale-125 transition-transform">A+</button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-8 md:p-16">
            <div className="max-w-xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-black mb-10 border-l-4 border-red-600 pl-6 leading-tight">
                {selectedSong.title}
              </h2>
              <div
                className="text-slate-200 transition-all duration-200"
                style={{ fontSize: `${fontSize}px` }}
              >
                {formatContent(selectedSong.content)}
              </div>
              <div className="h-32" />
            </div>
          </div>
        </div>
      )}

      <footer className="text-center py-12 text-slate-600 text-[10px] tracking-[0.2em] uppercase">
        Coro Voces de Navidad • 2025
      </footer>
    </div>
  );
}