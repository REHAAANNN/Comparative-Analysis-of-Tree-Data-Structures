import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      {/* Background image and overlay */}
      <div className="absolute inset-0 -z-10">
          
          <video
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      className="absolute inset-0 w-full h-full object-cover z-[-1]"
    >
      <source src="/bg.mp4" type="video/mp4" />
    </video>

        <div className="absolute inset-0 bg-white/10" />
      </div>
      <div className="relative z-10 max-w-2xl w-full mx-auto mt-24 mb-24 p-10 rounded-[18px] bg-white/15 backdrop-blur-md shadow-2xl  flex flex-col items-center">
        <h1 className="text-6xl md:text-7xl font-extrabold bg-clip-text text-center text-[#58b3dd] mb-6 blink">
          TREE'S
        </h1>
        <p className="text-lg text-[#c6d4eb] text-center mb-8 max-w-2xl text-[14px]">
          Explore, visualize, and analyze tree data structures in a futuristic way. Discover BSTs, AVL Trees, B-Trees, and more with interactive tools and sci-fi inspired design!
        </p>
        <div className="flex flex-wrap gap-6 justify-center">
          <Link href="/analize">
            <button className="px-8 py-3 rounded-[6px] text-[13px] text-white font-bold text-xl shadow-lg hover:scale-110 transition bg-black/40 hover:shadow-[#7dd4fc]">
              ANALYZE
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}