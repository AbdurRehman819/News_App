import React from 'react'
import Wrapper from './wrapper'
import { useNewsContext } from '../context/newsContext'
const Category = () => {

  const categories = ['business', 'entertainment', 'general', 'health', 'science', 'sports', 'technology']
  const { fetchNews, setNews } = useNewsContext();

  async function  handleClick(e){
    const cate=e.target.value;
    const data = await fetchNews(`/everything?q=${cate}`);
    setNews(data.articles);
  }
  return (
   <Wrapper>
    <div className='flex gap-4 width-fit overflow-x-auto py-4 scrollbar-none justify-center'>
      {categories.map((category,index) => {
        return (
          <button className="btn btn-primary" key={index} value={category} onClick={handleClick}>
            {category}
          </button>
        )
      })}
    </div>
   </Wrapper>
  )
}

export default Category
