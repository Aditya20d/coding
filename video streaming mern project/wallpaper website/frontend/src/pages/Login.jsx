import { useState } from "react"
import { useDispatch } from "react-redux";
import { loginUser } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";

function Login() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("")

  const dispatch = useDispatch();
  const navigate = useNavigate()

  function handleClick() {


    const userData = {
      name,
      password
    }

    dispatch(loginUser(userData))
    navigate("/",{replace:true})
  }

  return (
    <>
      <div>
        <input type="text" placeholder="email" onChange={(e) => { setName(e.target.value) }} />
        <input type="text" placeholder="password" onChange={(e) => { setPassword(e.target.value) }} />
        <button onClick={handleClick}>Submit</button>

      </div>
    </>


  )
}

export default Login;