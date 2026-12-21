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
  const [selectedSong, setSelectedSong] = useState<Song | null>(null);
  const [fontSize, setFontSize] = useState(18);

  const filteredSongs = songs.filter(song =>
    song.title.toLowerCase().includes(search.toLowerCase()) ||
    song.id?.toLowerCase().includes(search.toLowerCase())
  );

  const formatContent = (text: string) => {
    return text.split('\n').map((line, index) => {
      // Títulos de canción [ Canción ] en Dorado
      if (line.trim().startsWith('[') && line.trim().endsWith(']')) {
        return (
          <div key={index} className="mt-10 mb-4 text-[#D4AF37] font-bold border-b border-[#D4AF37]/30 pb-2 tracking-wider uppercase text-sm">
            {line.replace('[', '').replace(']', '')}
          </div>
        );
      }

      // Coro o Estrofa en Rojo Navidad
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
        <p key={index} className="mb-1.5 text-slate-200 opacity-95 leading-relaxed">
          {line}
        </p>
      );
    });
  };

  return (
    <div className="min-h-screen bg-[#2D0A0A] text-slate-100 font-sans selection:bg-[#D4AF37]/30">
      {/* Fondo decorativo con tonos Burdeo y Verde Pino */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-red-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-emerald-900/20 rounded-full blur-[100px]" />
      </div>

      {/* Header Estilo Elegante */}
      <header className="sticky top-0 z-30 backdrop-blur-md bg-[#3D0C0C]/90 border-b border-[#D4AF37]/20 px-6 py-8 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-[#D4AF37] via-[#F9E27D] to-[#D4AF37] bg-clip-text text-transparent mb-2">
          Navidad
        </h1>
        <p className="text-[#F9E27D] text-lg font-semibold mb-1">24 de diciembre</p>
        <p className="text-[#D4AF37]/70 text-sm font-medium uppercase tracking-[0.3em] mb-6">IMPCH Villa Alemana</p>

        <div className="max-w-md mx-auto relative group">
          <input
            type="text"
            placeholder="Buscar himno o nombre..."
            className="w-full bg-black/20 border border-[#D4AF37]/30 rounded-2xl py-4 px-6 pl-12 outline-none focus:ring-2 focus:ring-[#D4AF37]/50 transition-all text-lg placeholder:text-slate-500"
            onChange={(e) => setSearch(e.target.value)}
          />
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]">🔍</span>
        </div>
      </header>

      {/* Lista de Canciones con bordes dorados */}
      <main className="max-w-2xl mx-auto p-6 relative z-10">
        <div className="grid gap-4">
          {filteredSongs.map((song) => (
            <div
              key={song.id}
              onClick={() => setSelectedSong(song)}
              className="group bg-white/5 hover:bg-[#D4AF37]/10 border border-[#D4AF37]/10 p-5 rounded-2xl cursor-pointer transition-all active:scale-95 flex justify-between items-center"
            >
              <div>
                <span className="inline-block px-2 py-0.5 rounded-md bg-red-600/20 text-red-400 text-[10px] font-bold uppercase mb-2 border border-red-600/30">
                  {song.category}
                </span>
                <h3 className="text-xl font-semibold text-slate-100 group-hover:text-[#D4AF37] transition-colors">
                  {song.title}
                </h3>
              </div>
              <span className="text-[#D4AF37] text-2xl opacity-50 group-hover:opacity-100 transition-opacity">→</span>
            </div>
          ))}
        </div>
      </main>

      {/* Visor de Canción con estética de pergamino moderno */}
      {selectedSong && (
        <div className="fixed inset-0 z-50 bg-[#1A0505] flex flex-col animate-in fade-in slide-in-from-bottom-8 duration-300">
          <div className="p-4 border-b border-[#D4AF37]/20 flex justify-between items-center bg-[#2D0A0A]">
            <button onClick={() => setSelectedSong(null)} className="px-4 py-2 text-[#D4AF37] font-bold hover:bg-[#D4AF37]/10 rounded-lg transition-colors">← Volver</button>
            <div className="flex gap-4 items-center bg-black/40 rounded-full px-4 py-2 border border-[#D4AF37]/20">
              <button onClick={() => setFontSize(Math.max(14, fontSize - 2))} className="text-xl font-bold px-2 text-[#D4AF37] active:scale-125 transition-transform">A-</button>
              <span className="text-sm font-mono text-white/60">{fontSize}</span>
              <button onClick={() => setFontSize(Math.min(42, fontSize + 2))} className="text-xl font-bold px-2 text-[#D4AF37] active:scale-125 transition-transform">A+</button>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-8 md:p-16">
            <div className="max-w-xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-black mb-10 border-l-4 border-[#D4AF37] pl-6 leading-tight text-[#D4AF37]">
                {selectedSong.title}
              </h2>
              <div 
                className="transition-all duration-200"
                style={{ fontSize: `${fontSize}px` }}
              >
                {formatContent(selectedSong.content)}
              </div>
              <div className="h-32" />
            </div>
          </div>
        </div>
      )}

      <footer className="text-center py-12 text-[#D4AF37]/40 text-[10px] tracking-[0.3em] uppercase">
        Coro Voces de Navidad • IMPCH Villa Alemana
      </footer>
    </div>
  );
}