import React from 'react'
import './Topheader.css'
import { CiGlobe } from "react-icons/ci";  
import { MdKeyboardArrowDown } from "react-icons/md"; 


const Topheader = () => {
  return (
    <div className="top-header">
        <div className='top-header-left'>  
            <div className='logo'>
                WIX
            </div>
        
            <ul className='list'>
                    <li className='product'>Product<MdKeyboardArrowDown className='arrowdown'/></li>
                    <li className='solutions'>Solutions<MdKeyboardArrowDown className='arrowdown'/></li>
                    <li className='resources'>Resources<MdKeyboardArrowDown className='arrowdown'/></li>
                    <li className='pricing'>Pricing</li>
            </ul>
            
            <div className='horizon-line'>
            </div>
        </div>
        <div className='top-header-right'>
            
            <div className='list-right'>
                <div className='wixel'>Wixel</div>
                <div className='wix-studio'>Wix Studio</div>
                <div className='enterprise'>Enterprise</div>
            </div>
            
            <div className='top-header-log'>
                <div className='globe'><CiGlobe className='globe'/></div>
                <div className='horizon-line'></div>
                <div className='login'>Log In</div>
            </div>
        </div>
    </div>
  )
}

export default Topheader
