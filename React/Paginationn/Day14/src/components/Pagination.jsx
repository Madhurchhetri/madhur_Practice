import React from 'react'

const Pagination = ({totalProducts ,  pagePerProducts , setCurrentPage}) => {
    let pageNumber = []
    for(let i = 1; i<= Math.ceil(totalProducts / pagePerProducts); i++){
        pageNumber.push(i)
    }
  return (
    <div className='flex justify-center items-center gap-2'>
        {
            pageNumber.map((num)=>{
                return (
                    <button
                    onClick={()=>setCurrentPage(num)}
                    className='flex justify-center items-center rounded-2xl border-2 px-2 py-1 cursor-pointer'
                    >{num}</button>
                )
            })
        }
    </div>
  )
}

export default Pagination