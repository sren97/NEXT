import React from 'react'
import Feature from '@/app/components/molecules/Feature'
import Image from 'next/image';

interface Information{
    firstWord?: string;
    secondWord?: string;
    text: string;
    button: string;
    orientation: boolean;
}

const Index = ({firstWord = 'Work', secondWord = 'Together', text='Images, Videos, PDFs and audio files are supported. Create math expressions and diagrams directly from the app. Take photos with the mobile app and save them to a note.', button='Get Started', orientation = false}: Information) => {
  return (
    <div className={orientation ? 'flex items-center justify-center gap-10 flex-row-reverse' : 'flex flex-row items-center justify-center gap-10'}   >
        <div><Feature firstWord={firstWord} secondWord={secondWord} text={text} button={button} /></div>
        <div><Image src="/Work Together Image.svg" alt="Work Together" width={500} height={300} /></div>
    </div>
  )
}

export default Index