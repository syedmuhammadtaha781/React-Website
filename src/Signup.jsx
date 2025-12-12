import { Link } from 'react-router-dom';
import { useState } from 'react';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
function Signup(){
    const [inpValue,setinputValue] = useState({
      name: "",
      email: "",
      password: ""
    });
    function S_Click(){
      if (inpValue.name == ""||inpValue.email == "" || inpValue.password == "") {
        alert("Please fill the required fields");
        return;
      }
      let oldUsers = JSON.parse(localStorage.getItem("users"))
      || [];
      oldUsers.push(inpValue);
      localStorage.setItem("users",JSON.stringify(oldUsers))
      console.log(inpValue);
      setinputValue({
        name: "",
        email: "",
        password: ""
      })
    }
    return(
      <div className='L-S'>
        <h1>Signup</h1>
        <div className="L-S-container">
           <input type="text" placeholder='Name' value={inpValue.name} onChange={(e) => setinputValue({...inpValue,name : e.target.value})}/>
           <input type="email" placeholder="Email" value={inpValue.email} onChange={(e) => setinputValue({...inpValue,email : e.target.value})}/>
           <input type="password" name="" id="" value={inpValue.password} placeholder='Password' onChange={(e) => setinputValue({...inpValue,password : e.target.value})}/>
           <Link to="/">I already have an account</Link>
           <button onClick={S_Click}>Signup</button>
        </div>
      </div>
    );
}
export default Signup;