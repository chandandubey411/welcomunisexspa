import React from 'react'

const About = () => {
  return (
    <div className='flex flex-col justify-center mb-5'>
      <h1 className='py-3 text-6xl mb-2 font-semibold text-[#006453]'>About Us</h1>
      <div className='flex flex-col md:flex-row gap-6 items-center md:mx-24 mx-3'>
        <div className='border rounded-lg border-red-200 px-6 pb-5'>
          <h2 className='py-3 text-2xl mb-2 font-semibold text-[#006453]'>Spa Story</h2>
          <p>Welcome Unisex Spa is a serene sanctuary designed to rejuvenate 
            both body and mind. Combining time-honoured wellness traditions with 
            modern therapies, we create a holistic experience for every guest. Our 
            expert therapists and premium products ensure treatments that are deeply 
            relaxing and tailored to individual needs. The warm ambience, soothing music, 
            and elegant interiors make each visit a refreshing escape from daily stress. 
            At Welcome Unisex Spa, we believe self-care is for everyone and strive to make 
            every session a journey toward balance and well-being</p>
          <h2 className='py-3 text-2xl mb-2 font-semibold text-[#006453]'>Philosophy</h2>
          <p>At Welcome Unisex Spa, our philosophy is rooted in the belief that wellness is a way of life, not just an occasional indulgence. We view every treatment as an opportunity to restore harmony between body, mind, and spirit. By blending natural ingredients with expert techniques, we aim to nurture our guests from the inside out. Our tranquil environment encourages mindfulness, relaxation, and self-renewal in every visit. We are committed to making holistic self-care accessible, inclusive, and meaningful for everyone who walks through our doors.</p>
        </div>
        <div className='border rounded-lg border-red-200 px-6 pb-5'>
          <h2 className='py-3 text-2xl mb-2 font-semibold text-[#006453]'>Mission</h2>
          <p>The mission of Welcome Unisex Spa is to provide an inclusive haven where people of all genders can experience exceptional wellness treatments. We are dedicated to delivering personalized services that promote relaxation, rejuvenation, and self-care. Our goal is to combine skilled therapy with high-quality products in a serene and hygienic environment. By continuously innovating and maintaining high standards, we strive to exceed our guests’ expectations. Above all, we aim to inspire a culture of holistic well-being and make every visit a memorable journey toward balance and vitality.</p>
          <h2 className='py-3 text-2xl mb-2 font-semibold text-[#006453]'>Team Introduction</h2>
          <p>At Welcome Unisex Spa, our team is a group of passionate wellness professionals dedicated to your care and comfort. Each member brings expertise in massage, skincare, and holistic therapies, ensuring that every treatment is delivered with skill and precision. We value warmth, empathy, and professionalism, creating an environment where guests feel relaxed and supported. Continuous training keeps our therapists updated with the latest spa techniques and trends. Together, we work as one family to make every visit a refreshing and memorable experience for you.</p>
        </div>
      </div>
    </div>
  )
}

export default About