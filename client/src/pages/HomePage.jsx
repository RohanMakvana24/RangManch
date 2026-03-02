import React from "react";
import Layout from "../components/layout/Layout";
import { useSelector } from "react-redux";

const HomePage = () => {
  const { user } = useSelector((state) => state.auth);
  return (
    <>
      {/* HERO SECTION */}
      <header className="relative h-[90vh] flex items-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=1800"
            className="w-full h-full object-cover"
            alt="Featured"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#05070a] via-[rgba(5,7,10,0.6)] to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-[1600px] mx-auto px-8 w-full grid grid-cols-12 gap-8">
          <div className="col-span-12 lg:col-span-6">
            <div className="flex items-center space-x-3 mb-6">
              <span className="bg-red-600 text-[10px] font-black px-2 py-0.5 rounded uppercase">
                Original
              </span>
              <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">
                Season 1 Now Streaming
              </span>
            </div>

            <h1 className="text-7xl lg:text-8xl font-black mb-6 leading-[0.9] tracking-tighter">
              THE <br />
              <span className="text-white">MULTIVERSE</span>
            </h1>

            <p className="text-gray-300 text-lg font-light leading-relaxed max-w-xl mb-10 border-l-4 border-red-600 pl-6">
              In a world where every choice creates a new reality, one woman
              must navigate the echoes of her past to save the future of
              humanity.
            </p>

            <div className="flex space-x-4">
              <button className="bg-white text-black px-10 py-4 rounded-md font-black text-xs uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all flex items-center">
                ▶ Start Watching
              </button>

              <button className="bg-white/10 border border-white/10 px-10 py-4 rounded-md font-black text-xs uppercase tracking-widest hover:bg-white/20 transition">
                Add to List
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-[1600px] mx-auto px-8 -mt-24 relative z-20 pb-20">
        {/* TRENDING */}
        <section className="mb-16 mt-17">
          <div className="flex justify-between items-end mb-8">
            <h2 className="text-xl font-bold uppercase tracking-widest">
              Trending Now
            </h2>
            <div className="h-px flex-grow mx-8 bg-white/10"></div>
            <a
              href="#"
              className="text-xs font-bold text-gray-500 hover:text-red-600 transition uppercase"
            >
              View All
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="transition-all duration-300 hover:scale-105 hover:z-10 cursor-pointer"
              >
                <div className="aspect-[2/3] rounded-lg overflow-hidden relative border border-white/5">
                  <img
                    src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=400"
                    className="w-full h-full object-cover"
                    alt="movie"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PRICING */}
        <section className="bg-gradient-to-br from-zinc-900 to-black rounded-2xl p-12 border border-white/5 overflow-hidden relative">
          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-black mb-4 uppercase tracking-tighter">
                Choose Your <span className="text-red-600">Experience</span>
              </h2>

              <p className="text-gray-400 mb-8 max-w-md">
                Unlock 4K Ultra HD streaming, offline downloads, and exclusive
                early access to Rangmanch Originals.
              </p>

              <div className="flex space-x-8">
                <div>
                  <p className="text-2xl font-bold">
                    ₹499
                    <span className="text-xs text-gray-500 uppercase tracking-widest ml-1">
                      /mo
                    </span>
                  </p>
                  <p className="text-[10px] text-gray-500 uppercase font-bold">
                    Standard HD
                  </p>
                </div>

                <div className="border-l border-white/10 pl-8">
                  <p className="text-2xl font-bold text-red-600">
                    ₹799
                    <span className="text-xs text-gray-500 uppercase tracking-widest ml-1">
                      /mo
                    </span>
                  </p>
                  <p className="text-[10px] text-gray-500 uppercase font-bold">
                    Premium 4K + HDR
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button className="bg-white text-black px-12 py-5 rounded-full font-black text-sm uppercase tracking-[0.2em] hover:bg-red-600 hover:text-white transition-all shadow-2xl">
                Get Started Now
              </button>
            </div>
          </div>

          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-red-600/10 rounded-full blur-[100px]"></div>
        </section>
      </main>
    </>
  );
};

export default HomePage;
