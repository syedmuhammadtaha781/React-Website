import { Link } from 'react-router-dom';
import { useState } from 'react';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
function Login({setIsLoggedIn}){
  const [loginvalue,setloginvalue] = useState({
    email : "",
    password : ""
  })
  function L_Click(){
    if (loginvalue.email == "" || loginvalue.password == "") {
      alert("Please fill the required fields");
      return;
    }
  console.log(loginvalue);
  let users = JSON.parse(localStorage.getItem("users"))
  console.log(users);
  let usercheck = users.find(ele => ele.email == loginvalue.email);
  console.log(usercheck);
  if (usercheck.password == loginvalue.password) {
    setIsLoggedIn(true);
     localStorage.setItem("isLoggedin",true);
     alert("Login Successfully");
     setloginvalue({
      email : "",
      password : ""
     });
  }else{
    alert("Invalid Creds")
  }
  
  
  }
    return(
      <div className='L-S'>
         <h1>Login</h1>
         <div className="L-S-container">
           <input type="email" placeholder="Email" value={loginvalue.email} onChange={(e) => setloginvalue({...loginvalue,email : e.target.value})}/>
           <input type="password" name="" id="" placeholder='Password' value={loginvalue.password} onChange={(e) => setloginvalue({...loginvalue,password : e.target.value})} />
           <Link to="/signup">I don't have any account</Link>
           <button onClick={L_Click}>Login</button>
         </div>
         </div>
    );
}
export default Login;