import React from 'react'

const Hero = () => {
  return (
    <div>
    <div className='flex justify-between p-15 lg:px-35 items-center h-16'>
      <div>
       <h1 className='text-2xl font-bold text-black'>Ride</h1>
       </div>
      <div>
        <ul className='hidden lg:flex lg:gap-5 gap-2 text-gray-500'>
            <li>
                Request a ride
            </li>
            <li>
                Reserve a ride
            </li>
            <li>
               See prices
            </li>
            <li>
                Explore ride options
            </li>
            <li>
                Airport rides
            </li>
        </ul>
      </div>
    </div>

    <div className='flex flex-row justify-between gap-6 px-4 mt-0 lg:mt-8'>

      {/* {-Left-}   */}
      <div className='flex flex-col justify-center h-130 w-140 ml-6 lg:ml-45'>

       <div className='items-center'>
         <h1 className='text-5xl font-bold' >Request a ride for</h1>
            <h1 className='text-5xl font-bold mt-2'>now or later</h1>
       </div>

       <div className='mt-15'>
       <p><span className='font-semibold'>Up to 50% off your first 5 Uber rides.</span> T&Cs apply*</p>
       <p>*Valid within 15 days of signup.</p>
       </div>

       <div>
        <div className='p-3 mt-4 w-3/4 rounded-lg bg-gray-100 flex flex-row'>
            <div>
                Icon 
            </div>
            <input type='text' placeholder='Enter Location' className='outline-none ml-1'></input>
        </div>
        <div className='p-3 mt-4 w-3/4 rounded-lg bg-gray-100 flex flex-row'>
            <div>
                Icon 
            </div>
            <input type= 'text' placeholder='Enter Destination'className='outline-none ml-1'></input>
       </div>
        </div>

        <div className='flex flex-row mt-6 gap-6 mt-2'>
            <div className='bg-black rounded-lg px-4 py-3 text-white'>
             see prices
            </div>

            <div className='bg-gray-200 rounded-lg px-4 py-3 text-black'>
              schedule for later
            </div>
        </div>
      </div>
       
       {/* Right */}
       <div>
        <img
  className="hidden lg:block lg:h-139 lg:w-140 lg:mr-50"
  src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_1152,w_1152/v1683919251/assets/42/a29147-e043-42f9-8544-ecfffe0532e9/original/travel-ilustra.png"
  alt="hero"
/>
       </div>


    </div>
</div>

    
  )
}

export default Hero
