import React from 'react'
import "./Select.css"
import { NavLink } from "react-router-dom"
import { HiOutlineX } from 'react-icons/hi';


function Select() {
  return (
    <div>
      <div className="select__d">
        <div className="selected  container">
          <div className="selected__box">
            <div className="selected__box-left">
              <h2>Qabul qilish turini tanlang</h2>
              <p>Menyularni real vaqtda va joylashuv bo'yicha ko'rish uchun</p>
            </div>
            <div className="selected__box-right"><NavLink to={"/"}><HiOutlineX/></NavLink></div>
          </div>
          <div className="selected__box1">
            <div className="selected__box1-top">
              <div className="learn">
                <button className='learn__more'>Yetkazib berish </button>
                <button className='learn__more1'>Olib ketish</button>
              </div>
              <div className="learn1">
                <input className='learn1__input' type="search" placeholder='Manzilni kiriting' />
              </div>
              <div className="learn__card">

              </div>
              <div className="learn2">
                <button className='tasdiq'>Tasdiqlash</button>
              </div>
            </div>
            <div className="selected__box1-bottom">
            <iframe width={740} height={515} src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d95901.12697789182!2d69.25516788119275!3d41.31081673081141!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8c37ba4d070d%3A0xc21952f1c14b5da2!2sOqtepa%20Lavash%20-%20Bodomzor!5e0!3m2!1sru!2s!4v1687542725548!5m2!1sru!2s"></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Select