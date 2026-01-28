import { useContext, useState } from "react"
import Ct from "./Ct"
import { useNavigate } from "react-router-dom"
import axios from "axios"


const Login = () => {
  let [data,setData]=useState({"_id":"","pwd":""})
  let [msg,setMsg]=useState("")
  let obj=useContext(Ct)
  let navigate=useNavigate()
  let fun=(e)=>{
    setData({...data,[e.target.name]:e.target.value})

  }
  let login=()=>{
    axios.post("http://localhost:5001/login",data).then((res)=>{
      if(res.data.token!=undefined)
        {
          obj.updstore(res.data)
          navigate("/disp")
  
        }
        else{
          setMsg(res.data.msg)
        }
    })
  }
  return (
    <div className="form">
      <div className="msg">{msg}</div>
      <input type="text" placeholder="Enter id" name="_id" value={data._id} onChange={fun}/>
      <input type="password" placeholder="Enter pwd" name="pwd" value={data.pwd} onChange={fun}/>
      <button onClick={login}>Login</button>
    </div>

  )
}

export default Login