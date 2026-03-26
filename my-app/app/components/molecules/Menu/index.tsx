import React from 'react'
import Navtitle from '@/app/components/atoms/NavTitle'

const index = () => {
  return (
    <div className='flex flex-col lg:flex-row items-center w-1/2 justify-around'>
        <Navtitle text='Products'/>
        <Navtitle text='Solutions'/>
        <Navtitle text='Resources'/>
        <Navtitle text='Pricing'/>
    </div>
  )
}

export default index