import React from 'react'
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'



const Navbar = () => {
  return (
      
       <nav className="flex justify-between items-center bg-black h-16 gap-5 lg:px-35 px-10">
       <div className='flex gap-6'>
       <div className='flex items-center'>
       <h1 className='text-2xl font-semibold text-white'>Uber</h1>
       </div>  
       <div className="flex items-center">
        <ul className='font-semibold text-white flex flex-row gap-4 items-center align-middle'>
            <li>Ride</li>
            <li>Earn</li>
            <li>Business</li>
            <li>About</li>
        </ul>
       </div>
       </div>
        
       <div>
        <div>
            <ul className='font-semibold text-white flex flex-row gap-6 items-center align-middle'>
                <li>En</li>
                <li>Help</li>
                <li>Log in</li>
                <li>
                    <div className='bg-white rounded-full px-3 py-2'>
                        <h1 className='text-black'>Sign up</h1>
                    </div>
                </li>
            </ul>
        </div>
        </div>
    
      </nav>
  )
}

export default Navbar
