import React from 'react'
import { Icon } from "@iconify/react";
import LoggingButton from '@/app/components/atoms/Buttons/Login';
const Index = ({planTitle = 'Free'}, price = '$0/mo', message = 'Capture ideas and find them quickly') => {
  return (
    <div className='w-lg h-158.5 flex flex-col p-10 bg-blanco rounded-2xl border border-[#FFE492]'>
        <div>
            <h2 className='text-2xl font-bold text-left text-negro'>{planTitle}</h2>
            <div className='text-4xl py-5  my-10 font-bold text-left text-negro'>{price}</div>
        </div>
        <div>
            <h3 className='text-lg font-semibold text-left text-negro'>{message}</h3>
            <ul className='mt-5 flex flex-col gap-2'>
                <ItemList text='Sync Unlimited Devices' />
                <ItemList text='10 GB monthly uploads' />
                <ItemList text='200 MB max, note size' />
                <ItemList text='Customize Home dashboard and access extra widgets'/>
                <ItemList text='Connect primary Google Calendar account'/>
                <ItemList text='Add due dates, reminders, and notificactions to your tasks'/>
            </ul>
        </div>
        <div className='mt-10 flex justify-start items-center'>
            <LoggingButton/>
        </div>
    </div>
  )
}

const ItemList = ({ text = 'Capture ideas and find them quickly' }) => {
    return (
        <li className='flex flex-row items-center gap-2 text-left text-negro text-sm font-normal'>
            <Icon icon="material-symbols:check-circle-outline" width="24" height="24" />
            <span className='text-base font-normal text-left text-negro '>{text}</span>
        </li>
    )}

export default Index