import React from 'react'
import "./Kontakt.css"

function Kontakt() {
  return (
    <div>
      <br />
      
      <div className="kontakt container">
        <div className="kontakt__img">
          <img src="https://oqtepalavash.uz/assets/images/contacts_img.jpg" alt="" />
        </div>
        <div className="kontakt__qr">
          <img width={100} src="https://oqtepalavash.uz/assets/images/qr_oqtepa_contact.png" alt="" />
          <p>Izoh qoldiring yoki</p>
          <p>Telegramda savol bering</p>
          <br />
          <b>@Oqtepalavash_TM</b>


        </div>
        <div className="kontakt__text">
          <h2>Yagona aloqa markazi</h2>
          <p>+998 78 150 00 30</p>
          <br />
          <h2>Telegram bot</h2>
          <p>t.me/oqtepalavash_bot</p>
        </div>


      </div>
    </div>
  )
}

export default Kontakt