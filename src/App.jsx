import React from 'react'
import Topheader from './Components/Topheader.jsx'
import Bottomheader from './Components/Bottomheader.jsx'
import Card from './Components/Card.jsx'
import Content from './Components/Content.jsx'
import Number from './Components/Number.jsx'
import Fixedimage from './Components/Fixedimage.jsx'
import './App.css'
import { WebsiteEssentialsObj, DomainNameObj, WebInspireObj, PortFolioObj, BlorgObj, wixelObj } from './cardObjects.js'
import {useState} from "react"

function App() {
  const [activePage, setActivePage] = useState("Website Essentials");

  const cardObj = [
    {
      name: "Website Essentials",  
      obj: WebsiteEssentialsObj
    },
    {
      name: "Domain name & setup",
      obj: DomainNameObj
    },
    {
      name: "Website inspiration",
      obj: WebInspireObj
    },
     {
      name: "Portfolio website",
      obj: PortFolioObj
    },
     {
      name: "Blog like pro",
      obj: BlorgObj
    },
     {
      name: "Wix experts guides",
      obj: wixelObj
    },
  ]

  const obj = cardObj.find(item => item.name === activePage).obj

  const theArrayToDisplay= obj.map((card) => (
          <Card 
            key={card.id} 
            image={card.image} 
            textTitle={card.textTitle} 
          />
        ))

  return (
    <>
      <div className="app"></div>
      <div className='app-content'>
        <Topheader />
        <Bottomheader pageActive={activePage} 
        setActivePage={setActivePage}/>
        <Content activePage={activePage} />
        <div className='card-holder'>
          {theArrayToDisplay}
        </div>
        <Number />
        <Fixedimage />
      </div>
    </>
  )
}

export default App