// import React from "react";

// const Navbar = () => {
//   return (
//     <div className="w-[80%] mr-4 absolute right-2 flex justify-between text-zinc-300">
//       <div className="flex gap-3 px-4 py-3 border border-zinc-500 rounded w-[40%] bg-[#211A2A]/20 backdrop-blur-xl">
//         <i class="ri-search-line"></i>
//         <h3>Search for films, directors, or actors...</h3>
//       </div>

//       <div className="flex gap-4">
//         <i className="ri-notification-3-line text-2xl bg-[#433357da] px-3 py-2 rounded text-center items-center"></i>
//         <i className="ri-user-3-line text-2xl bg-[#433357da] px-3 py-2 rounded text-center items-center"></i>
//       </div>
//     </div>
//   );
// };

// export default Navbar;


import React from "react";

const Navbar = () => {
  return (
    <div className="flex justify-between items-center text-zinc-300">
      <div className="flex gap-3 px-4 py-3 border border-zinc-500 rounded w-[40%] bg-[#211A2A]/20 backdrop-blur-xl">
        <i className="ri-search-line"></i>
        <span className="text-sm">Search for films, directors, or actors...</span>
      </div>

      <div className="flex gap-4">
        <i className="ri-notification-3-line text-xl bg-[#433357da] px-3 py-2 rounded"></i>
        <i className="ri-user-3-line text-xl bg-[#433357da] px-3 py-2 rounded"></i>
      </div>
    </div>
  );
};

export default Navbar;
