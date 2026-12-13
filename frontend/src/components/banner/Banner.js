import React, { useState, useEffect, memo, useMemo } from 'react'
import "./Banner.css"
import { HiSortDescending } from 'react-icons/hi';
import { AiOutlineHeart} from 'react-icons/ai';
import { NavLink } from "react-router-dom"
import axios from "../../api"
import Single from '../single/Single';

function Banner() {

  const [category, setCategory] = useState("")
  const [datav, setDatav] = useState([])
  const [single, setSingle] = useState(null)


  const filterData = (data) => {
    return data.filter(item => item.category === category)
  }
  
  const memoFilter = useMemo(() => {
    return filterData(datav)
  }, [category])

  const memoCategory = useMemo(() => {
    let categories = []
    for (let item of datav) {
      if (!categories.includes(item.category)) {
        categories.push(item.category)
      }

    }
    return categories

  }, [datav])

  // backend
  useEffect(() => {
    axios.get("/products")
      .then(res => {
        console.log(res.data)
        setDatav(res.data.innerData)
      })
      .catch(err => console.log(err))
  }, [])

  return (
    <div>
      <div className="banner container">
        <div className="banner__right">
          <button className='top__btn'><HiSortDescending /> <b>Katalog</b></button>
          <div className="banner__main">
            {
              memoCategory?.map((item, inx) =>
                <button key={inx} onClick={() => setCategory(item)}
                  className={`main__name ${category === item ? "active" : ""}`}>
                  <img width={67} src="http://cc.oqtepalavash.uz/api/image/pc-d224e206-f047-4ab6-b4b2-bddadb60137c.jpg" alt="" />
                  {item.category} {item}</button>)
            }

          </div>
        </div>


        <div className="banner__left">

          <div className="banner__left-top">
            <h2>Lavashlar</h2>
          </div>
          <div className="lavash__menu">
            {
              memoCategory?.map((item, inx) =>
                <button key={inx} onClick={() => setCategory(item)}
                  className={`lavash__menu-btn ${category === item ? "active" : ""}`}>
                  {item}</button>)
            }

          </div>

          <div className="banner__left-bottom">

            {
              memoFilter?.map((item) =>
                <div key={item.id} className="banner__cart">
                  <div className="banner__img-auto">
                    <img onClick={()=> setSingle(item)} className='banner__img' src={item.url} alt="" />
                    
                    <NavLink to={"/profile"}>
                    <div className="heart__some">
                      <AiOutlineHeart/>
                    </div>
                    </NavLink>
                    
                  </div>
                  <div className="pd">
                    <h3>{item.title}</h3>
                    <p className='cart__price'><span><b>{item.price}</b></span> so'm</p>
                    <NavLink to={"/select"}>
                    <button className='add_to'>Qo'shish</button>
                    </NavLink>
                  </div>
                </div>
              )
            }
          </div>

        </div>
      </div>
      <Single  setSingle={setSingle} single={single}/>
    </div>
  )
}

{/* <div className="div">    
            <button className='main__name'> <img width={67} src="http://cc.oqtepalavash.uz/api/image/pc-d224e206-f047-4ab6-b4b2-bddadb60137c.jpg" alt="" /> Lavashlar</button>
            <button className='main__name'> <img width={67} src="http://cc.oqtepalavash.uz/api/image/pc-b5b63730-d79a-4a30-a83c-e9e26c0ec6f9.jpg" alt="" /> Pitsalar</button>
            <button className='main__name'> <img width={67} src="http://cc.oqtepalavash.uz/api/image/pc-1770b939-3709-42a9-a03e-7416bba8be64.jpg" alt="" /> Burger va donerlar</button>
            <button className='main__name'> <img width={67} src="http://cc.oqtepalavash.uz/api/image/pc-6c55dea5-abd2-49c0-bba7-f6e5d105ad69.jpg" alt="" /> Hot doglar</button>
            <button className='main__name'> <img width={67} src="http://cc.oqtepalavash.uz/api/image/pc-b5c9706f-bd76-47ef-8e5f-3ed9edd4a16d.jpg" alt="" /> Haggi</button>
            <button className='main__name'> <img width={67} src="http://cc.oqtepalavash.uz/api/image/pc-8871fd2f-1f3a-45dc-8b64-c6e9e646c336.jpg" alt="" /> Klab sendvich</button>
            <button className='main__name'> <img width={67} src="http://cc.oqtepalavash.uz/api/image/pc-bc13f002-728b-4b83-a20d-3b1fa55fc7b6.jpg" alt="" /> Sneklar</button>
            <button className='main__name'> <img width={67} src="http://cc.oqtepalavash.uz/api/image/pc-498d1f69-5ff2-483d-bcaf-1f95fc68af3b.jpg" alt="" /> Qarsildoq jo'jalar</button>
            <button className='main__name'> <img width={67} src="http://cc.oqtepalavash.uz/api/image/pc-26050a61-3cbd-43aa-8248-0f9765af195a.jpg" alt="" /> Salatlar</button>
            <button className='main__name'> <img width={67} src="http://cc.oqtepalavash.uz/api/image/pc-1e57e68c-23da-48ee-a419-0241dff4f7a8.jpg" alt="" /> Shirinliklar</button>
            <button className='main__name'> <img width={67} src="http://cc.oqtepalavash.uz/api/image/pc-5426cec0-987c-4882-9ae8-ca4014ddd224.jpg" alt="" /> ichimliklar</button>
            <button className='main__name'> <img width={67} src="http://cc.oqtepalavash.uz/api/image/pc-2a2e5174-f08e-4257-861d-3c0883689938.png" alt="" /> Souslar</button>
            <button className='main__name'> <img width={67} src="http://cc.oqtepalavash.uz/api/image/pc-e66b7286-5000-4fe4-9aed-fe5104b18795.jpg" alt="" /> Setlar</button> 
            </div>  */}
export default memo(Banner)