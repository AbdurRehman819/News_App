import React, {useEffect} from 'react'
import Wrapper from '../components/wrapper'
import Card from '../components/Card'
import api from '../config/Axios'
import { useNewsContext } from '../context/newsContext'
import Loadar from '../components/loadar'

const News = () => {
  
  const {news,setNews,fetchNews,loading}= useNewsContext();
  console.log(news);

  useEffect(()=>{
    (async()=>{
           const data = await fetchNews();
           setNews(data.articles);
    })();
   
  },[]);
  
  if(loading) return <Loadar className="p-[250px]"/>

  return (
    <Wrapper>
    <div className='grid grid-cols-3 gap-6'> 
      {news.map((newsDetails,index)=>{
        if(!newsDetails.urlToImage) return null;
        return(
          <Card key={index} details={newsDetails} />
        )
      })}
  

  </div>
    </Wrapper>
  )
}

export default News
