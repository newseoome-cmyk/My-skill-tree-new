import React, { useState } from 'react';

const skills = [
  { id: 1, name: 'Fireball', description: 'Shoots a powerful fireball.' },
  { id: 2, name: 'Ice Shield', description: 'Creates a protective shield of ice.' },
  { id: 3, name: 'Lightning Strike', description: 'Strikes enemies with lightning.' },
  { id: 4, name: 'Healing', description: 'Restores HP over time.' },
  { id: 5, name: 'Teleport', description: 'Instantly move short distances.' },
];

export default function SkillTree() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="grid grid-cols-3 gap-6 p-8">
      {skills.map(skill => (
        <div
          key={skill.id}
          onClick={() => setSelected(skill)}
          className="bg-purple-800 p-6 rounded-xl shadow-lg hover:scale-105 transition-transform cursor-pointer flex flex-col items-center justify-center text-white"
        >
          <div className="text-2xl font-bold mb-2">{skill.name}</div>
          <div className="w-4 h-4 bg-yellow-400 rounded-full animate-pulse"></div>
        </div>
      ))}

      {selected && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center">
          <div className="bg-purple-900 p-8 rounded-2xl shadow-xl max-w-md text-white">
            <h2 className="text-3xl font-bold mb-4">{selected.name}</h2>
            <p className="mb-6">{selected.description}</p>
            <button
              onClick={() => setSelected(null)}
              className="bg-yellow-400 text-purple-900 font-bold px-6 py-2 rounded-lg hover:bg-yellow-300 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
