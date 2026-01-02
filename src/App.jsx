import React from 'react'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Movies from './components/Movies'
import Reviews from './components/Reviews'

// const App = () => {
//   return (
//     <div className='h-[150vh] p-5 bg-gradient-to-br from-[#211A2A] via-[#363861] to-[#211A2A]'>
//       <Sidebar />
//       <Navbar />
//       <Hero />
//       <Reviews />
//       <Movies />
//     </div>
//   )
// }

// export default App

const App = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#211A2A] via-[#363861] to-[#211A2A]">
      <Sidebar />

      {/* Main Content */}
      <div className="ml-60 p-5 space-y-10">
        <Navbar />
        <Hero />
        <Reviews />
        <Movies />
      </div>
    </div>
  )
}

export default App; 