import React from 'react'
import "./Footer.css"
import oqtepa from "../../assets/oqtepa.png"
// import { IoCall } from 'react-icons/io';
import { BsTelegram } from 'react-icons/bs';
import { FaInstagramSquare } from 'react-icons/fa';

function Footer() {
  return (
    <div>
        <div className="footer container">
            <hr />
            <div className="footer__top">
                <div className="footer__top-left">
                    <img src={oqtepa} alt="" />
                </div>
                <div className="footer__top-static">
                    <button className='this__btn'>Menyu</button>
                    <button className='this__btn'>Biz haqimizda</button>
                    <button className='this__btn'>Filiallar</button>
                    <button className='this__btn'>Kontaktlar</button>
                </div>
                <div className="footer__top-right">
                    <button className='three'> +998 94 828 52 28</button> 
                    <button className='three'> <BsTelegram/> Telegram</button>
                    <button className='three'> +998 94 828 85 28</button>
                    <button className='three'> <FaInstagramSquare/> Instagram</button>

                </div>
            </div>
            <hr />
            <div className="footer__bottom">
                <div className="footer__bottom__left">&copy; OQTEPA LAVASH</div>
                <div className="footer__bottom__right">FINTECH PLATFORMS</div>
            </div>
        </div>
    </div>
  )
}

export default Footer