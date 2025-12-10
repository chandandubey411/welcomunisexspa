import React from 'react'
import Gallery1 from '../assets/images/Gallery1.png'
import Gallery2 from '../assets/images/Gallery2.png'
import Gallery3 from '../assets/images/Gallery3.png'
import Gallery4 from '../assets/images/Gallery4.png'
import Gallery5 from '../assets/images/Gallery5.png'
import Gallery6 from '../assets/images/Gallery6.png'
const Gallery = () => {
  return (
    <div className='flex flex-col justify-center w-full items-center'>
      <h1 className='py-3 text-6xl mb-2 font-semibold text-[#006453]'>Gallery</h1>
      <div className='flex flex-wrap gap-6 justify-center max-w-[1300px]'>
        <div className='rounded-lg overflow-hidden'>
          <img src={Gallery1} alt=""  className='w-[320px] object-cover rounded-lg'/>
        </div>
        <div className='rounded-lg overflow-hidden'>
          <img src={Gallery2} alt=""  className='w-[320px] object-cover rounded-lg'/>
        </div>
        <div className='rounded-lg overflow-hidden'>
          <img src={Gallery3} alt=""  className='w-[320px] object-cover rounded-lg'/>
        </div>
        <div className='rounded-lg overflow-hidden'>
          <img src={Gallery4} alt=""  className='w-[320px] object-cover rounded-lg'/>
        </div>
        <div className='rounded-lg overflow-hidden'>
          <img src={Gallery5} alt=""  className='w-[320px] object-cover rounded-lg'/>
        </div>
        <div className='rounded-lg overflow-hidden'>
          <img src={Gallery6} alt=""  className='w-[320px] object-cover rounded-lg'/>
        </div>
      </div>
    </div>
  )
}

export default Gallery