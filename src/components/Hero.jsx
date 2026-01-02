// import React from "react";

// const Hero = () => {
//   return (
//     <div className='h-[30vw] px-10 absolute border-zinc-200 mt-20 right-0 w-[80%] mr-6 rounded bg-[url("/public/images/banner2.png")] bg-cover'>
//       <h3 className="flex gap-4 mt-10 text-white rounded border border-zinc-700 bg-zinc-500/20 w-fit px-2 py-1 rou">
//         🔥 Now Trending
//       </h3>
//       <div className="flex gap-3 mt-20">
//         <h3 className="px-3 py-1 bg-zinc-500/20 rounded text-white border border-zinc-700">
//           Drama
//         </h3>
//         <h3 className="px-3 py-1 bg-zinc-500/20 rounded text-white border border-zinc-700">
//           Fancy
//         </h3>
//       </div>

//       <h2 className="text-5xl font-medium mt-3 text-white li"> Dimensional Kids on <br /> an Adventure </h2>
//       <p className="text-zinc-300 mt-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos, facere! <br /> Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quasi, sunt.</p>

//       <div className="flex gap-5 mt-5 items-center">
//         <button className="px-2 py-2 rounded bg-purple-400"><i class="ri-play-fill"></i> Watch Now</button>
//         <i className="py-2 px-3 rounded bg-zinc-600/50 text-white text-xl ri-download-line"></i>
//         <i className="py-2 px-3 rounded bg-zinc-600/50 text-white text-xl ri-information-line"></i>
//       </div>
//     </div>
//   );
// };

// export default Hero;

import React from "react";

const Hero = () => {
  return (
    <div className='h-[30vw] rounded bg-[url("/public/images/banner2.png")] bg-cover bg-center p-10 text-white'>
      <h3 className="w-fit px-3 py-1 rounded border border-zinc-700 bg-zinc-500/20">
        🔥 Now Trending
      </h3>

      <div className="flex gap-3 mt-10">
        <span className="px-3 py-1 bg-zinc-500/20 rounded border border-zinc-700">Drama</span>
        <span className="px-3 py-1 bg-zinc-500/20 rounded border border-zinc-700">Fantasy</span>
      </div>

      <h2 className="text-5xl font-medium mt-4">
        Dimensional Kids <br /> on an Adventure
      </h2>

      <p className="text-zinc-300 mt-3 w-[60%]">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi, sunt.
      </p>

      <div className="flex gap-5 mt-6">
        <button className="px-4 py-2 rounded bg-purple-500 flex items-center gap-2">
          <i className="ri-play-fill"></i> Watch Now
        </button>
        <i className="px-3 py-2 rounded bg-zinc-600/50 ri-download-line"></i>
        <i className="px-3 py-2 rounded bg-zinc-600/50 ri-information-line"></i>
      </div>
    </div>
  );
};

export default Hero;
