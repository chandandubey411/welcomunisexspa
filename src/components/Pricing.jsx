import React from 'react'
import { NavLink } from 'react-router-dom'

const Pricing = () => {
  return (
    <div className='px-24 bg-[#F9F7F3] flex flex-col gap-10 items-center'>
      <h1 className='pt-3 md:text-6xl text-4xl font-semibold text-[#006453]'>Welcome Unisex Spa</h1>
      <div className='py-2 px-10 text-[#006453] text-2xl bg-[#B6FDB3] rounded-2xl w-max'>Special offer Banner</div>
      <div className='flex flex-wrap gap-6 justify-center'>
        <div className='border-8 border-[#B6FDB3] rounded-xl w-[320px] '>
          <p className='text-[#006453] text-2xl font-semibold mb-2'>Swedish Massage</p>
          <p className='text-[#006453] text-xl mb-1'>Uses essential oils for enhanced relaxation</p>
          <div className='flex items-center text-[#006453] justify-around'>
            <p className='font-semibold'>	₹1,200 - ₹1,800</p>
            <p>60 mins</p>
          </div>
        </div>
        <div className='border-8 border-[#B6FDB3] rounded-xl w-[320px] '>
          <p className='text-[#006453] text-2xl font-semibold mb-2'>Aromatherapy Massage</p>
          <p className='text-[#006453] text-xl mb-1'>Relaxing full-body massage improving circulation</p>
          <div className='flex items-center text-[#006453] justify-around'>
            <p className='font-semibold'>	₹1,300 - ₹1,650</p>
            <p>60 mins</p>
          </div>
        </div>
        <div className='border-8 border-[#B6FDB3] rounded-xl w-[320px] '>
          <p className='text-[#006453] text-2xl font-semibold mb-2'>Deep Tissue Massage</p>
          <p className='text-[#006453] text-xl mb-1'>Targets muscle knots and chronic pain</p>
          <div className='flex items-center text-[#006453] justify-around'>
            <p className='font-semibold'>	₹1,400 - ₹1,800</p>
            <p>60 mins</p>
          </div>
        </div>
        <div className='border-8 border-[#B6FDB3] rounded-xl w-[320px] '>
          <p className='text-[#006453] text-2xl font-semibold mb-2'>Hot Stone Massage</p>
          <p className='text-[#006453] text-xl mb-1'>Heated stones used to ease muscle tension</p>
          <div className='flex items-center text-[#006453] justify-around'>
            <p className='font-semibold'> ₹1,200 - ₹1,800</p>
            <p>30-60 mins</p>
          </div>
        </div>
        <div className='border-8 border-[#B6FDB3] rounded-xl w-[320px] '>
          <p className='text-[#006453] text-2xl font-semibold mb-2'>Body Scrubs & Wraps</p>
          <p className='text-[#006453] text-xl mb-1'>Exfoliation and moisturizing treatments</p>
          <div className='flex items-center text-[#006453] justify-around'>
            <p className='font-semibold'>		₹1,500 - ₹2,000</p>
            <p>60 mins</p>
          </div>
        </div>
        <div className='border-8 border-[#B6FDB3] rounded-xl w-[320px] '>
          <p className='text-[#006453] text-2xl font-semibold mb-2'>Couples Massage</p>
          <p className='text-[#006453] text-xl mb-1'>Side-by-side massage for two</p>
          <div className='flex items-center text-[#006453] justify-around'>
            <p className='font-semibold'>	₹3,500 - ₹9,800</p>
            <p>60-90 mins</p>
          </div>
        </div>
      </div>
      <button className='bg-[#006453] text-white text-2xl font-semibold px-4 py-2 rounded-2xl'><NavLink to={'/contact'}>Book Now</NavLink></button>
    </div>
  )
}

export default Pricing