// import React from "react";

// const Movies = () => {
//   return (
//     <div className="h-[15vw] w-[80%] text-white absolute mr-4 right-2 mt-[82vh] rounded">
//       <div>
//         <div className="flex justify-between">
//           <h2 className="text-2xl font-medium">More Like This</h2>
//           <h3 className="px-3 py-1 rounded border w-fit border-zinc-500 bg-zinc-700/20">
//             See All
//           </h3>
//         </div>

//         <div className="mt-7 flex gap-3">
//           <div className="relative rounded bg-amber-400 w-[20vw] h-[13vw] bg-[url('/public/images/img.jpg')] bg-cover bg-center">
//             <i className="ri-bookmark-line text-2xl absolute top-2 right-2 bg-indigo-950/70 px-1 py-1 rounded"></i>
//             <h2 className="text-xl font-medium absolute bottom-0 w-full rounded bg-zinc-800/30 px-3 py-2">
//               Midnight Mischief Squad
//             </h2>
//           </div>

//           <div className="relative rounded bg-amber-400 w-[20vw] h-[13vw] bg-[url('/public/images/img2.jpg')] bg-cover bg-center">
//             <i className="ri-bookmark-line text-2xl absolute top-2 right-2 bg-indigo-950/70 px-1 py-1 rounded"></i>
//             <h2 className="text-xl font-medium absolute bottom-0 w-full rounded bg-zinc-800/30 px-3 py-2">
//               Midnight Mischief Squad
//             </h2>
//           </div>

//           <div className="relative rounded bg-amber-400 w-[20vw] h-[13vw] bg-[url('/public/images/img3.jpg')] bg-cover bg-center">
//             <i className="ri-bookmark-line text-2xl absolute top-2 right-2 bg-indigo-950/70 px-1 py-1 rounded"></i>
//             <h2 className="text-xl font-medium absolute bottom-0 w-full rounded bg-zinc-800/30 px-3 py-2">
//               Midnight Mischief Squad
//             </h2>
//           </div>

//           <div className="relative rounded bg-amber-400 w-[20vw] h-[13vw] bg-[url('/public/images/img4.jpg')] bg-cover bg-center">
//             <i className="ri-bookmark-line text-2xl absolute top-2 right-2 bg-indigo-950/70 px-1 py-1 rounded"></i>
//             <h2 className="text-xl font-medium absolute bottom-0 w-full rounded bg-zinc-800/30 px-3 py-2">
//               Midnight Mischief Squad
//             </h2>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Movies;


import React from "react";

const Movies = () => {
  return (
    <div className="text-white">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-medium">More Like This</h2>
        <span className="px-3 py-1 rounded border border-zinc-500 bg-zinc-700/20">
          See All
        </span>
      </div>

      <div className="mt-6 flex gap-4">
        {["img.jpg", "img2.jpg", "img3.jpg", "img4.jpg"].map((img, i) => (
          <div
            key={i}
            className={`relative w-[20vw] h-[13vw] rounded bg-[url('/public/images/${img}')] bg-cover bg-center`}
          >
            <i className="ri-bookmark-line absolute top-2 right-2 bg-indigo-950/70 px-2 py-1 rounded"></i>
            <h3 className="absolute bottom-0 w-full px-3 py-2 bg-zinc-900/40">
              Midnight Mischief Squad
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Movies;
