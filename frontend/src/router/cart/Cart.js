import React from 'react'
import Empty from '../../components/empty/Empty'
import "./Cart.css"
import { CiSquareChevLeft } from 'react-icons/ci';
import { NavLink } from "react-router-dom"


function cart() {
  return (
    <div>

      <div className="go__home-cart">
        <h3 className='shopping'><NavLink to={"/"}><span> <CiSquareChevLeft /> </span></NavLink> Savatcha</h3>
      </div>
      <div className="empty__cart">
        <Empty
          desc=" Afsuski savatchangiz bo'sh:"
          img="https://oqtepalavash.uz/assets/images/empty_cart.png" />
      </div>
      <div className="vars">
        <NavLink className='navlink__cart' to={"/"}><button className='vars__btn'>Buyurtmani boshlash</button></NavLink>

      </div>
      <br />
    </div>
  )
}

export default cart