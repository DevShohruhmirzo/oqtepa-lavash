import React from 'react'
import "./Profile.css"
import { NavLink } from "react-router-dom"
import { HiOutlineX } from 'react-icons/hi';

function Profile() {
    return (
        <div>
            <div className="profile__main">
                <div className="profile__cart container">
                    <div className="profile__top">
                        <h1>Kirish</h1>
                        <NavLink to={"/"}><HiOutlineX /></NavLink>
                    </div>
                    <div className="profile__static">
                        <label htmlFor="">Ismingiz</label>
                        <br />
                        <input type="text" placeholder='ism' />
                        <br />
                        <label htmlFor="">Sizning telefon raqamingiz</label>
                        <br />
                        <input type="number" placeholder='+998 ( _ _ )  _ _ _  _ _  _ _' />
                    </div>
                    <div className="profile__end">
                        <button className='profile__end-btn'>Tasdiqlash</button>
                    </div>

                </div>

            </div>
        </div>
    )
}

export default Profile