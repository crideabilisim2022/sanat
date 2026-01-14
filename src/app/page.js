"use client";

import { useMemo } from "react";

export default function Home() {
  // Yıldız verilerini sadece "something special" için oluşturuyoruz
  const stars = useMemo(() => createStars(25), []);

  return (
    <main className="relative min-h-screen flex items-center justify-center text-center text-white px-6 overflow-hidden">
      {/* Arka Plan Grid */}
      <div className="absolute inset-0 grid grid-cols-3 grid-rows-3">
        {[2, 3, 8, 5, 1, 6, 7, 4, 9].map((num) => (
          <div
            key={num}
            className="bg-cover bg-center"
            style={{ backgroundImage: `url('/img/${num}.jpg')` }}
          />
        ))}
      </div>

      {/* Koyu overlay */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" />

      {/* İçerik */}
      <div className="relative z-10">
        <h1 className="relative text-7xl md:text-7xl font-bold tracking-wide mb-8 block text-white text-transparent bg-clip-text">
          We are preparing
          <span className="absolute inset-0 -z-10">
            <span className="absolute inset-0 bg-white/20 -skew-x-12 blur-sm rotate-1"></span>
            <span className="absolute inset-0 bg-white/40 -skew-x-6 blur-sm rotate-0"></span>
            <span className="absolute inset-0 bg-white/25 -skew-x-10 blur-xs rotate-2"></span>
          </span>
        </h1>

        <p className="text-6xl md:text-5xl opacity-95 relative block mb-8">
          for{" "}
          <span className="relative inline-block">
            something special
            {/* Yıldızlar yalnızca burada */}
          </span>
        </p>
        {/* komun.com yazısı büyütülmüş */}
        <span className="absolute  -translate-x-1/2 text-5xl md:text-6xl font-bold text-white/70 z-20">
          komun.com
          {stars.map((star, i) => (
            <span
              key={i}
              className="absolute"
              style={{
                top: star.top,
                left: star.left,
                fontSize: star.size,
                color: star.color,
                animation: `twinkleUp 2s ease-in-out ${star.delay} infinite`,
              }}
            >
              ✦
            </span>
          ))}
        </span>
      </div>
    </main>
  );
}

// ⭐ Yıldızları oluşturan fonksiyon
function createStars(count) {
  const arr = [];
  for (let i = 0; i < count; i++) {
    const top = Math.floor(Math.random() * 100) + "%";
    const left = Math.floor(Math.random() * 100) + "%";
    const size = (Math.random() * 0.4 + 0.2).toFixed(2) + "em"; // boyut 0.2-0.6em
    const delay = (Math.random() * 3).toFixed(2) + "s"; // delay 0-3s
    const color = Math.random() > 0.5 ? "white" : "#f5e050";
    arr.push({ top, left, size, delay, color });
  }
  return arr;
}
