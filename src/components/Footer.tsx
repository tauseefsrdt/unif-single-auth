import React from 'react'
import inl from "@/assets/home/1.png"
import fb from "@/assets/home/2.png"
import gmail from "@/assets/home/3.png"
import link from "@/assets/home/et_linkedin.png"

const Footer: React.FC = () => {

    return (
        <>
            <div className='flex flex-row py-[0.8rem] px-[0.8rem] bg-custom-gradient-footer'>
                <div className='flex-grow flex-shrink-0 basis-[50%] sm:basis-[50%] md:basis-[50%] lg:basis-[50%]'>
                    <div className="w-full">
                        <ul className='flex flex-row items-center justify-end gap-[2.5rem] pr-[5%] border-r border-[#fff]'>
                            <li><img src={fb} /></li>
                            <li><img src={inl} /></li>
                            <li><img src={gmail} /></li>
                            <li><img src={link} /></li>
                        </ul>
                    </div>
                </div>
                <div className='flex-grow flex-shrink-0 basis-[50%] sm:basis-[50%] md:basis-[50%] lg:basis-[50%] pl-[3%] border-l border-[#fff]'>
                    <div className='text-[16px] text-[#fff]'>
                        <span>Copyright © Unif 2025</span>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Footer

