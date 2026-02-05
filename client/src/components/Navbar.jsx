import React from 'react'
//   bookname > booktitle > bookauthor > bookprice
const Navbar = () => {
  return (
    <div className='flex justify-between items-center p-4 bg-gray-200 px-5'>
        <div className='text-2xl font-bold'>
            <h1>Library</h1>
        </div>
        <div className='font-semibold'>
            <ul className='flex gap-4'>
                <li className='cursor-pointer hover:text-blue-500'>Home</li>
                <li className='cursor-pointer hover:text-blue-500'>About</li>
                <li className='cursor-pointer hover:text-blue-500'>Contact</li>
            </ul>
        </div>
    </div>
  )
}

export default Navbar