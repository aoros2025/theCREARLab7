'use client';
import React, { useState } from 'react';

export default function PeoplePage() {
  const [isSpanish, setIsSpanish] = useState(false);

  return (
    <main className="px-6 py-10 max-w-7xl mx-auto text-gray-800">
      {/* ===== Language Toggle ===== */}
      <div className="flex justify-end mb-8">
        <button
          onClick={() => setIsSpanish(!isSpanish)}
          className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transition"
        >
          {isSpanish ? 'English' : 'Español'}
        </button>
      </div>

      {/* ===== Page Content ===== */}
      <section>
        <h1 className="text-4xl font-bold mb-4">Meet Our Team</h1>
        <p>
          {isSpanish
            ? 'Pase el cursor sobre cada nombre para obtener más información sobre los miembros del equipo.'
            : 'Hover over each name to learn more about our team members.'}
        </p>
      </section>
    </main>
  );
}
