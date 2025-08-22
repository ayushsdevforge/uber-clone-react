import React from 'react'

const Suggestion = () => {
  return (
    <div>
      <div className='px-100 sm:px-10 lg:px-50 my-5'>
        <h1 className='text-4xl font-semibold'>Suggestions</h1>
      </div>

      {/* Responsive grid */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 px-4 sm:px-10 lg:px-50'>

        {/* Card 1 */}
        <div className='h-48 bg-gray-200 rounded-lg flex flex-row justify-between'>
          <div className='w-5/7 px-4 mt-4'>
            <h1 className='text-xl font-semibold pb-1'>Ride</h1>
            <p>Go anywhere with Uber Request a ride, hop, in and go</p>
            <div className='rounded-full text-center bg-white w-2/5 py-2 my-4'>
              <h1 className='font-semibold'>details</h1>
            </div>
          </div>
          <div className='flex items-center'>
            <img src='https://mobile-content.uber.com/launch-experience/ride.png' alt='ride' />
          </div>
        </div>

        {/* Card 2 */}
        <div className='h-48 bg-gray-200 rounded-lg flex flex-row'>
          <div className='w-5/7 px-4 mt-4'>
            <h1 className='text-xl font-semibold pb-1'>Ride</h1>
            <p>Go anywhere with Uber Request a ride, hop, in and go</p>
            <div className='rounded-full text-center bg-white w-2/5 py-2 my-4'>
              <h1 className='font-semibold'>details</h1>
            </div>
          </div>
          <div className='flex items-center w-50'>
            <img src='https://mobile-content.uber.com/uber_reserve/reserve_clock.png' alt='reserve' />
          </div>
        </div>

        {/* Card 3 */}
        <div className='h-48 bg-gray-200 rounded-lg flex flex-row'>
          <div className='w-5/7 px-4 mt-4'>
            <h1 className='text-xl font-semibold pb-1'>Ride</h1>
            <p>Go anywhere with Uber Request a ride, hop, in and go</p>
            <div className='rounded-full text-center bg-white w-2/5 py-2 my-4'>
              <h1 className='font-semibold'>details</h1>
            </div>
          </div>
          <div className='flex items-center w-50'>
            <img src='https://mobile-content.uber.com/launch-experience/intercity.png' alt='intercity' />
          </div>
        </div>

        {/* Card 4 */}
        <div className='h-48 bg-gray-200 rounded-lg flex flex-row'>
          <div className='w-5/7 px-4 mt-4'>
            <h1 className='text-xl font-semibold pb-1'>Ride</h1>
            <p>Go anywhere with Uber Request a ride, hop, in and go</p>
            <div className='rounded-full text-center bg-white w-2/5 py-2 my-4'>
              <h1 className='font-semibold'>details</h1>
            </div>
          </div>
          <div className='flex items-center w-50'>
            <img src='https://mobile-content.uber.com/launch-experience/Hourly2021.png' alt='hourly' />
          </div>
        </div>

      </div>
    </div>
  )
}

export default Suggestion
