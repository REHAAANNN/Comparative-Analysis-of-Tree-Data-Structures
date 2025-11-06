'use client';
import { useState } from 'react';

export default function HomePage() {
  const [data, setData] = useState('');
  const [searchKey, setSearchKey] = useState('');
  const [result, setResult] = useState(null);

  const handleAnalyze = async () => {
    const numbers = data.split(',').map(x => parseInt(x.trim())).filter(x => !isNaN(x));
    const key = parseInt(searchKey);

    if (!numbers.length || isNaN(key)) {
      alert('Please enter valid numbers and a search key.');
      return;
    }

    const res = await fetch('/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: numbers, searchKey: key })
    });

    const json = await res.json();
    setResult(json);
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-6 overflow-hidden">
      {/* Wallpaper with opacity */}
      <img
        src="/10780703.jpg"
        alt="wallpaper"
        className="absolute inset-0 w-full h-full object-cover -z-10 opacity-80"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#1e1e26]/80 to-[#2d1b4e]/80 -z-10" />
      <div className="max-w-2xl w-full bg-white/10 backdrop-blur-md rounded-[8px] shadow-2xl p-8 flex flex-col items-center">
        <h1 className="text-5xl font-bold text-sky-300  md:text-5xl text-center mb-6 tracking-widest">
          Analize the tree
        </h1>
        <label className="w-full text-white mb-2">Enter comma-separated numbers:</label>
        <textarea
          value={data}
          onChange={(e) => setData(e.target.value)}
          rows={4}
          className="w-full p-3 rounded-[6px] bg-white/70 text-black mb-4 hover:cursor-pointer"
          placeholder=""
        />
        <label className="w-full text-white mb-2">Enter search key:</label>
        <input
          value={searchKey}
          onChange={(e) => setSearchKey(e.target.value)}
          className="w-full p-3 rounded-[6px] bg-white/70 text-black mb-6 hover:cursor-pointer"
          placeholder=""
        />
        <button
          onClick={handleAnalyze}
          className="px-8 py-3 text-[15px] rounded-[8px] text-white bg-black/10 text-xl shadow hover:scale-110 transition hover:shadow-[#7DD3FC] mb-6"
        >

        Analize
        </button>

        {result && (
          <div className="w-full mt-6">
            <h2 className="text-3xl font-bold text-[#7DD3FC] mb-4 text-center">Results</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white/30 rounded-xl overflow-hidden shadow border border-cyan-400">
                <thead>
                  <tr>
                    <th className="px-4 py-2 text-black">Tree</th>
                    <th className="px-4 py-2 text-black">Insert (ms)</th>
                    <th className="px-4 py-2 text-black">Search (ms)</th>
                    <th className="px-4 py-2 text-black">Delete (ms)</th>
                    <th className="px-4 py-2 text-black">Height</th>
                  </tr>
                </thead>
                <tbody>
                  {result.trees.map(tree => (
                    <tr key={tree.name} className="hover:bg-cyan-100/30 transition">
                      <td className="px-4 py-2 text-black">{tree.name}</td>
                      <td className="px-4 py-2 text-[#cfd5df]">{tree.insert.toFixed(3)}</td>
                      <td className="px-4 py-2 text-[#cfd5df]">{tree.search.toFixed(3)}</td>
                      <td className="px-4 py-2 text-[#cfd5df]">{tree.delete.toFixed(3)}</td>
                      <td className="px-4 py-2 text-[#cfd5df]">{tree.height}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 text-lg text-white text-center">
              <strong className="text-[#7DD3FC] text-[15px]">Recommended Tree:</strong> <p className='text-[16px]'>{result.bestTree}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
