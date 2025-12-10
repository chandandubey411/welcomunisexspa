import React from 'react'
import service1 from '../assets/images/service1.png'
import service2 from '../assets/images/service2.png'
import service3 from '../assets/images/service3.png'
import service4 from '../assets/images/service4.png'
import service5 from '../assets/images/service5.png'
import { NavLink } from 'react-router-dom'
const Service = () => {
  return (
    <div className='flex md:flex-row flex-col md:gap-5'>
      <div className='md:w-[72%] md:mt-7'>
        <div className='text-left pl-9 py-3 text-6xl text-white font-semibold bg-[#006453]'>Massages</div>
        <div className='text-left pl-9 py-3 text-[#006453] text-6xl bg-[#B6FDB3]'>Facials</div>
        <div className='flex md:flex-row flex-col'>
          <div className='text-[#006453] text-3xl border md:w-[60%] flex flex-col gap-4' >
            <div className='rounded-xl overflow-hidden flex items-center px-10 py-5 gap-10 '>
              <img src={service1} alt="" className='h-20 object-cover rounded-xl'/>
              <p>Swedish Massage</p>
            </div>
            <div className='rounded-xl border-green-400 border-2 overflow-hidden flex items-center px-10 py-5 gap-10 '>
              <img src={service2} alt="" className='h-20 object-cover rounded-xl' />
              <p>HydralFacial</p>
            </div>
            <div  className='rounded-xl bg-[#B6FDB3] overflow-hidden flex items-center px-10 py-5 gap-10 '>
              <img src={service3} alt="" className='h-20 object-cover rounded-xl'/>
              <p>Sweaweed Body Wrap</p>
            </div>
            <div className='rounded-xl border-4 border-green-300 overflow-hidden flex items-center px-10 py-5 gap-10 '>
              <img src={service4} alt="" className='h-20 object-cover rounded-xl'/>
              <p>Couples Massage</p>
            </div>
          </div>
          <div className='md:p-7 p-4 md:w-[40%] md:space-y-32 space-y-5'>
            <p className='text-[#006453] md:text-7xl text-3xl'>Body Wrapex Treat-ments</p>
            <button className='bg-[#006453] text-white md:text-2xl font-semibold px-4 py-2 rounded-2xl'><NavLink to={'/contact'}>Book Now</NavLink></button>
          </div>
        </div>
      </div>
      <div className='p-7'>
        <div className='rounded-xl overflow-hidden '>
          <img src={service5} alt="" className='object-cover rounded-xl' />
        </div>
      </div>
    </div>
  )
}

export default Service