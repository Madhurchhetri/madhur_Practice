import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Pagination from './components/Pagination';

const App = () => {
  const [products , setProducts] = useState([]);
  const [currentPage , setCurrentPage] = useState(1);
  const [pagePerProducts , setPagePerProducts] = useState([5]);

  const fetchData = async () =>{
    const result = await axios.get('https://dummyjson.com/products')
    console.log(result.data.products);
    setProducts(result.data.products)
    
  }

  useEffect(()=>{
    fetchData()
  },[])

  const lastIndexPage = currentPage * pagePerProducts;
  const firstIndexPage = lastIndexPage - pagePerProducts;
  const currentPageProducts = products.slice(firstIndexPage , lastIndexPage)
  
  return (
    <div className='w-full'>
      <div className='flex flex-wrap justify-center items-center gap-3 px-2 py-3'>
        {
          currentPageProducts.map((item)=>{
            return (
              <div key={item.id}
                  className='w-[350px] h-[300px] flex flex-col justify-center bg-amber-300 rounded-2xl items-center'>
                  <img 
                  className='w-[200px] h-[200px] object-cover'
                  src={item.images} alt={item.title} />
                  <h1>{item.title}</h1>
              </div>
            )
          })
        }
      </div>
      <div>
        <Pagination totalProducts = {products.length} pagePerProducts={pagePerProducts} setCurrentPage={setCurrentPage} />
      </div>
    </div>
  )
}

export default App