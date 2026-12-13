import React from 'react'
import "./Navbar.css"
import oqtepa from "../../assets/oqtepa.png"
import uz from "../../assets/uzbek.png"
import ru from "../../assets/russian.png"
import en from "../../assets/english.png"
import { MdLocationPin } from 'react-icons/md';
import { AiOutlineGlobal, AiFillHeart } from 'react-icons/ai';
import { CiSearch } from 'react-icons/ci';
import { NavLink, useLocation } from "react-router-dom"

import { TiThMenu } from 'react-icons/ti';
import { FaShoppingCart, FaUser } from 'react-icons/fa';



function Navbar() {
    return (
        <div>
            <div className="navbar__top">
                <div className="navbar__top-div container">
                    <div className="navbar__cart-start">
                    <NavLink to={"/"}><img className='img__brend' src={oqtepa} alt="" /></NavLink>
                    </div>
                    <div className="navbar__cart-static">
                        <div className="cart__static-top">
                            <ul className='top__ul'>
                                <li><NavLink to={"/"}> <TiThMenu/> Menyu  </NavLink></li>
                                <li> <NavLink to={"/about"}> Biz haqimizda</NavLink></li>
                                <li> <NavLink to={"/branch"}> Filiallar</NavLink></li>
                                <li><NavLink to={"/kontakt"}> Kontaktlar</NavLink></li>
                                <li><NavLink to={"/select"}>
                                    <MdLocationPin />
                                </NavLink>
                                    <NavLink to={"/select"}>
                                    <div className="div__none">
                                        Yetkazib berish yoki olib...
                                        <br />
                                        <span className='red__inv'>Qabul qilish turini tanlang</span>
                                    </div>
                                </NavLink>
                                </li>
                                <li>
                                    <AiOutlineGlobal />
                                    <div className="div__none">
                                        Hudud
                                        <br />
                                        <span>
                                            <select className='select' name="" id="">
                                                <option value="">Namangan</option>
                                                <option value="">Toshkent</option>
                                                <option value="">Nukus</option>
                                                <option value="">Andijon</option>
                                                <option value="">Qo'qon</option>
                                                <option value="">Farg'ona</option>
                                            </select>
                                        </span>
                                    </div>
                                </li>
                            
                                <li> <NavLink to={"/heart"}> <AiFillHeart/> Sevimlilar  </NavLink></li>
                                <li> <NavLink to={"/cart"}> <FaShoppingCart/> Savatcha </NavLink></li>
                                <li> <NavLink to={"/profile"}> <FaUser/> Profil </NavLink></li>
                                
                            </ul>
                        </div>
                        <div className="cart__static-bottom">
                            <CiSearch />
                            <input type="text" placeholder='Pishloqli tandir lavash...' />
                        </div>
                    </div>
                    <div className="navbar__cart-end">
                        <div className="cart__end-top">
                            <div className="lang">
                            <img width={30} src={uz} alt="" />
                                <select name="" id="">
                                    <option value="">
                                        {/* <img src={uz} alt="" /> */}
                                        Uz
                                    </option>
                                    <option value="">
                                        {/* <img src={en} alt="" /> */}
                                        En
                                    </option>
                                    <option value="">
                                        {/* <img src={ru} alt="" /> */}
                                        Ru
                                    </option>
                                </select>
                            </div>
                            <NavLink to={"/profile"}>
                            <div className="user">Kirish</div>
                            </NavLink>
                        </div>
                        <NavLink to={"/select"}>
                        <button className='cart__end-btn'>Buyurtmani boshlash</button>
                        </NavLink>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Navbar