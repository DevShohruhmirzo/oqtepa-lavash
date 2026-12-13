import React from 'react'
import Empty from '../../components/empty/Empty'
import { CiSquareChevLeft } from 'react-icons/ci';
import { NavLink } from "react-router-dom"
import "./Heart.css"

function Heart() {
  return (
    <div>
      
      <div className="go__home-cart">
        <h3 className='shopping'><NavLink to={"/"}><span> <CiSquareChevLeft /> </span></NavLink> Sevimlilar</h3>
      </div>
      <div className="empty__cart2">
        <Empty
          desc=" Afsuski, siz hali sevimlilaringizga hech narsa qo'shmadingiz"
          img="https://oqtepalavash.uz/assets/images/empty_fav_list.png" />
      </div>
      <br />
    </div>
  )
}

export default Heart