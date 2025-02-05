// import React from 'react'
import Image from 'next/image';

interface propertiesType {
  title: string;
  tags: string[];
  img: string;
  description: string;
}

const page:React.FC<propertiesType> = ({title, tags, img, description}) => {
  return (
    <div className='border-2 shadow-2xl border-[#75153f] w-[300px] sm:w-[340px]'>
      <div>
        <Image className='h-auto w-[300px] sm:w-[340px]'
        src={img}
        width={340}
        height={340}
        alt={title}
        />
      </div>

      <div className='p-6 space-y-4'>
        <div className='text-4xl font-semibold'>{title}</div>
        <div> {description} </div>
        <div>
          {tags.map((el) => (<div className='tags' key={el}>
            {el}
            </div>))}
        </div>
      </div>
    </div>
  )
}

export default page
