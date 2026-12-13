import React, { useState, useEffect } from 'react'
import "./Single.css"
import axios from '../../api'
import { NavLink } from "react-router-dom"
import { HiOutlineX } from 'react-icons/hi';


function Single({ single, setSingle }) {
  const [url, setUrl] = useState("")
  const [title, setTitle] = useState("")
  const [price, setPrice] = useState("")

  useEffect(() => {
    if (single) {
      setUrl(single?.url)
      setTitle(single?.title)
      setPrice(single?.price)
    } 
  }, [single])
  const handleUpdate = (e) => {
    e.preventDefault()

    // let updatedData = {title, desc}

    // axios.put(`/blogs/${editData._id}`, updatedData)
    //     .then(res=> {
    //         console.log(res);
    //         setReload(p=>!p)
    //         toast.success("o'zgartirildi")
    //         setEditData(null)
    //     })
    //     .catch(err=> console.log(err))
  }
  return (
    <div>
      {
        single && <div
          onClick={() => setSingle(null)}
          className="edit__blog-shadow"></div>
      }
      <div className={`edit__blog ${single ? "show" : ""}`}>
            
            
            <form onSubmit={handleUpdate} action="">
            <div className="single container">
        <div className="single__top-hot">
          <h2>{title}</h2>
          <h2 className='home__single'><NavLink to={"/"}><HiOutlineX/></NavLink></h2>     </div>
        <div className="single__bot-hot">
          <div className="single__cart">
            <img width={700} src={url} alt="" />
          </div>
          <div className="single__cart">
            <h2>{title}</h2>
            <p className='price__span'><span>{price}</span> so'm</p>
            <p className='gray__p'>Yupqa non, pomidor, chips, molgo'shti, qizil sous, mayonez</p>
            <button className='single__cart-btn'>Qo'shish</button>
          </div>
        </div>

      </div>
    
            </form> 

        </div>
    </div>
  )
}

export default Single