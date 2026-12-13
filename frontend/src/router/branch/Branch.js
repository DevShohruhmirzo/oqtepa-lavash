import React, {useState, useEffect} from 'react'
import "./Branch.css"
import { MdLocationPin } from 'react-icons/md';
import axios from "../../api"


function Branch() {

  const [town, setTown] = useState([])
  useEffect(()=>{
    axios.get("/users")
      .then(res=> {
        console.log(res.data)
        setTown(res.data.innerData) // innerData qo'wama back
      })
      .catch(err=> console.log(err))
  }, [])
  
  const handleUpdate = (e)=>{
    e.preventDefault()
}

  return (
    <div>
      <br />
      <div className="branch container">
        <div className="branch__top">
          <h1>Filiallar</h1>
          <div className="branch__btn">
            <button className='common'>Ro'yxat</button>
            <button className='common1'>Xarita</button>
          </div>
        </div>
{
  town?.map((index)=> <div onClick={handleUpdate}  key={index._id} className="branch__bottom">

  <div className="location">
    <div className="country__loc">
      <MdLocationPin />
       <div className="country__none">
        <p>{index.name}</p>
        <p className='town'>{index.username}</p>
      </div>
      
    </div>
    <div className="country__loc1">
      <p>Restoran 02:40 da yopiladi</p>
    </div>
  </div>

  <hr/>
  <div className="location1">
    <div className="loc__time">
      <p className='town'>Ish vaqti</p>
      <p>Dush-Yak: 10:00-02:40</p>
    </div>
    <div className="loc__time1">
      <p className='town'>Telefon</p>
      <p>+998 94 150 00 30</p>
    </div>
  </div>

</div>
)
}

      </div>
      <br />
      <br />
    </div>
  )
}

export default Branch