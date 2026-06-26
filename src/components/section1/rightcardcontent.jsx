import React from 'react'

const Rightcardcontent = (props) => {
  return (
    <div>
       <div className='absolute top-0 left h-full w-full p-10 flex flex-col justify-between'>
        <h2 className='bg-white rounded-full h-14 w-14 flex  font-semibold justify-center items-center'>{props.id}</h2>
      <div className='text-black'>
        <p className ='text-lg leading-normal text-white mb-10'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Itaque, obcaecati.Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quas, autem.</p>
        <div>
          <button className='bg-blue-400 text-white font-medium px-6 text-lg py-2 rounded-full'>{props.tag}</button>
          <button className='bg-blue-400 text-white font-medium px-6 text-lg py-2 rounded-full' ><i className="ri-arrow-right-line"></i></button>
        </div>
      </div>
      </div>
    </div>
  )
}

export default Rightcardcontent
