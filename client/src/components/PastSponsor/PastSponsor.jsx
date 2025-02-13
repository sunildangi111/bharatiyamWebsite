import React from 'react'
import past from "../../assets/images/Past Sponsor/past-sponsor.jpg"

const PastSponsor = () => {
  return (
    <div>
        <h1>Past sponsor</h1>
        <div className='w-full h-40'>
            <img  className='w-full h-full object-cover' src={past} alt="" />
        </div>
    </div>
  )
}

export default PastSponsor
