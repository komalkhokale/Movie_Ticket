// import React from "react";

// const Sidebar = () => {
//   return (
//     <div className="w-60 h-screen fixed bg-[#211A2A]/10 backdrop-blur-xl  text-white p-5 rounded border-zinc-600 border">
//       <div className="flex gap-3 items-center">
//       <i className="ri-tv-fill text-2xl text-violet-400"></i>
//         <h1 className="text-2xl font-medium">Drameeo</h1>
//       </div>

//       <div className="mt-5 flex flex-col text-zinc-300 gap-5 border-b pb-7 border-zinc-600">
//         <div className="flex gap-4 items-center">
//           <i className="ri-home-5-line text-xl"></i>
//           <h2 className="text-sm">Home</h2>
//         </div>

//         <div className="flex gap-4 items-center">
//           <i class="ri-compass-3-line"></i>
//           <h2 className="text-sm">Explore</h2>
//         </div>

//         <div className="flex gap-4 items-center">
//           <i class="ri-film-line"></i>
//           <h2 className="text-sm">Genres</h2>
//         </div>

//         <div className="flex gap-4 items-center">
//           <i class="ri-heart-3-line"></i>
//           <h2 className="text-sm">Favorites</h2>
//         </div>
//       </div>

//       <div className="mt-5 flex flex-col text-zinc-300 gap-5 border-b pb-7 border-zinc-600">
//         <div className="flex gap-4 items-center">
//           <i class="ri-play-circle-line"></i>
//           <h2 className="text-sm">Continue Watching</h2>
//         </div>

//         <div className="flex gap-4 items-center">
//           <i class="ri-time-line"></i>
//           <h2 className="text-sm">Recently Added</h2>
//         </div>

//         <div className="flex gap-4 items-center">
//           <i class="ri-folders-line"></i>
//           <h2 className="text-sm">My Collections</h2>
//         </div>

//         <div className="flex gap-4 items-center">
//           <i class="ri-download-line"></i>
//           <h2 className="text-sm">Downloads</h2>
//         </div>
//       </div>

//       <div className="mt-5 flex flex-col text-zinc-300 gap-5 pb-7">
//         <div className="flex gap-4 items-center">
//           <i class="ri-settings-3-line"></i>
//           <h2 className="text-sm">Settings</h2>
//         </div>
//       </div>

//       <div className="mt-5 flex flex-col text-zinc-300 gap-5 pt-20">
//         <div className="flex gap-4 items-center">
//         <i class="ri-logout-box-r-line"></i>
//           <h2 className="text-sm">Logout</h2>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Sidebar;


import React from "react";

const Sidebar = () => {
  return (
    <div className="w-60 h-screen fixed left-0 top-0 bg-[#211A2A]/20 backdrop-blur-xl text-white p-5 border-r border-zinc-700">
      <div className="flex gap-3 items-center">
        <i className="ri-tv-fill text-2xl text-violet-400"></i>
        <h1 className="text-2xl font-medium">Drameeo</h1>
      </div>

      <div className="mt-6 flex flex-col gap-5 text-zinc-300">
        {[
          ["ri-home-5-line", "Home"],
          ["ri-compass-3-line", "Explore"],
          ["ri-film-line", "Genres"],
          ["ri-heart-3-line", "Favorites"],
        ].map(([icon, text]) => (
          <div key={text} className="flex gap-4 items-center">
            <i className={`${icon} text-xl`}></i>
            <h2 className="text-sm">{text}</h2>
          </div>
        ))}
      </div>

      <div className="mt-8 border-t border-zinc-600 pt-6 flex flex-col gap-5 text-zinc-300">
        {[
          ["ri-play-circle-line", "Continue Watching"],
          ["ri-time-line", "Recently Added"],
          ["ri-folders-line", "My Collections"],
          ["ri-download-line", "Downloads"],
        ].map(([icon, text]) => (
          <div key={text} className="flex gap-4 items-center">
            <i className={`${icon} text-xl`}></i>
            <h2 className="text-sm">{text}</h2>
          </div>
        ))}
      </div>

      <div className="absolute bottom-6 left-5 flex gap-4 text-zinc-300">
        <i className="ri-logout-box-r-line text-xl"></i>
        <span>Logout</span>
      </div>
    </div>
  );
};

export default Sidebar;
