
// import React from 'react'

interface propertiesType{
   title: string;
}
const Headings: React.FC<propertiesType> = ({title}) => {
  return (
    <div className='text-center text-4xl pb-8'>
        <p className='border-b-4 inline-block pb-2'>{title}</p>
    </div>
  )
}

export default Headings
