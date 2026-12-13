import React from 'react'

function Empty({ desc, img }) {
  return (
    <div className='empty'>
      <p>{desc}</p>
      <br />
      <img width={250} src={img} alt="" />
    </div>
  )
}

export default Empty