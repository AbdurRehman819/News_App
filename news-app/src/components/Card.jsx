import React from 'react'

const Card = ({ details }) => {
  return (
   
        <div className="card bg-base-200 shadow-sm">
  <figure>
    <img
       className='aspect-video'
      src={details.urlToImage}
      alt="news" />
  </figure>
  <div className="card-body">
    <h2 className="card-title line-clamp-2">{details.title}</h2>
    <p className="line-clamp-3">{details.description}</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary" onClick={()=>window.open(details.url, `_blank`)}>read more</button>
    </div>
  </div>
</div>
      
  
  )
}

export default Card
