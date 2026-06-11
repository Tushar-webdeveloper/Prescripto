import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='md:mx-10'>
        <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
            {/* ---------- Left Section---------- */}
            <div>
                <img className='mb-5 w-40' src={assets.logo} alt="" />
                <p className='w-full m:w-2/3 text-gray-600 leading-6'>Lorem Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Iure nobis quae similique aspernatur fugiat. Dolor quae quod maxime quia fuga. ipsum dolor sit lore15
                 amet consectetur adipisicing elit. Tempore odio ratione veritatis doloribus adipisci in, animi maiores ullam mollitia vitae quisquam facere perspiciatis labore at.</p>
            </div>

            {/* ---------- Center Section---------- */}
            <div>
            <p className='text-xl font-medium mb-5'>COMPANY</p>
            <ul className='flex-flex-col gap-2 text-gray-600'>
                <li>Home</li>
                <li>About us</li>
                <li>Contact us</li>
                <li>Privacy policy</li>
            </ul>
            </div>

            {/* ---------- Right Section---------- */}
            <div>
                <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
                <ul className='flex-flex-col gap-2 text-gray-600'>
                    <li>=1-212-456-7890</li>
                    <li>prescripto@gmail.com</li>
                </ul>
            </div>
        </div>
        
        {/* -------- Copyright Text --------- */}
        <div>
            <hr />
            <p className='py-5 text-sm text-center'>Copyright 2024@ Prescripto - All Right Reserved.</p>
        </div>
    </div>
  )
}

export default Footer
