import React from 'react'
import './Bottomheader.css'
import { CiSearch } from "react-icons/ci";
import { MdKeyboardArrowDown } from "react-icons/md";
import { useState } from 'react';


const Bottomheader = ({pageActive, setActivePage}) => {
  const [show, setShow] = useState(false);
  const [display, setDisplay] = useState(false);
  return (
    <div className='bottomheader'>
      <div className='bottomheader-left'>
        Wix Blog
      </div>
      <div className='bottomheader-right'>
        <input/>
        <div className='bottomheader-right-icon'><CiSearch  className='search'/></div>
        <div className='horizon-line'></div>
        <div className='bottomheader-right-login'>
             <div className='build' style={{cursor: 'pointer'}} onClick={() => setShow(!show)}>Build Your Website<MdKeyboardArrowDown className='arrowdown'/>
             </div>
            <div className='grow' style={{cursor: 'pointer'}} onClick={() => setDisplay(!display)}>Grow Your Business <MdKeyboardArrowDown className='arrowdown'/></div>
            <div className='create'>Create your website</div>
        </div>
      </div>
      {
          show ? <div className="build-dropdown">
          <ul>
            <li
              className={pageActive === "Website Essentials" ? "active" : ""}
              onClick={()=> { setShow(false), setActivePage("Website Essentials")}}
            >
              Website Building</li>
            <li
              className={pageActive === "Domain name & setup" ? "active" : ""}
              onClick={()=> { setShow(false), setActivePage("Domain name & setup")}}
            >
              Domain name & setup</li>
            <li
              className={pageActive === "Website inspiration" ? "active" : ""}
              onClick={()=> { setShow(false), setActivePage("Website inspiration")}}
            >
              Website inspiration</li>
            <li
              className={pageActive === "Portfolio website" ? "active" : ""}
              onClick={()=> { setShow(false), setActivePage("Portfolio website")}}
            >
              Portfolio website</li>
            <li 
             className={pageActive === "Blog like pro" ? "active" : ""}
             onClick={()=> { setShow(false), setActivePage("Blog like pro")}}
            >
              Blog like pro</li>
            <li
             className={pageActive === "Wix experts guides" ? "active" : ""}
             onClick={()=> { setShow(false), setActivePage("Wix experts guides")}}
            >
              Wix experts guides </li>
            {/* <li>Resources</li> */}
          </ul>
        </div>: null
        }
        
      {
        display? <div className='grow-dropdown'>
          <ul>
            <li>Ecommerce 101</li>
            <li>Business Strategies</li>
            <li>Business Ideas</li>
            <li>Marketing Made Simple</li>
            <li>AI Knowledge Hub</li>
          </ul>
        </div> : null
      }

    </div>
  )
}

export default Bottomheader
