import React from 'react'
import './Content.css'

const Content = ({activePage}) => {
  const subTitle = [
    {
      name: "Website Essentials",
      text: "Experts share web design tips and simple tutorials to help you build a site that works and looks good. Learn how to choose a platform, design your pages and set it up for success."
    },
    {
      name: "Domain name & setup",
      text: "Your domain is where your website's journey begins. Get tips for choosing the right one, registering it and setting it up so your site runs smoothly from day one."
    },
    {
      name: "Website inspiration",
      text: "See what works and why. Explore real Wix websites by style, industry and purpose to guide your own design"
    },
     {
      name: "Portfolio website",
      text: "From scattered projects to standout portfolio. Learn how to organize and design with purpose—so your work gets noticed and rememberedd esign"
    },
     {
      name: "Blog like pro",
      text: "Get serious about blogging—learn how to build your blog, keep it fresh and make money from your content"
    },
    {
      name: "Wix experts guides",
      text: "Practical tips, step-by-step advice and insider know-how from Wix experts. Learn how to design, build and grow your site with guidance you can put into action right away."
    },
  ]
  return (
    <div className='wholecontent'>
    <div className='content'>
        <h1>{activePage}</h1>
        <p>{subTitle.find(item => item.name === activePage).text}</p>
    </div>
    </div>
  )
}

export default Content