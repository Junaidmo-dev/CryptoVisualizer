import React from 'react'
import InputPane from '../components/InputPane';


const ALgoMain = () => {
  return (
    <section className="w-full h-screen relative bg-white overflow-hidden">
       <div>
        <div id='left-input' className='p-8'>
                  <InputPane/>
        </div>
       </div>
    </section>
  )
}

export default ALgoMain