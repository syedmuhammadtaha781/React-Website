import logo from './logo.svg';
import './App.css';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Navbar from './Navbar';
import Home from './home';
import About from './About';
import Signup from './Signup';
import Login from './Login';
import Experience from './Experience';
import Contact from './Contact';
import {useState} from 'react';

function App() {
  const [isLoggedIn,setIsLoggedIn] = useState(localStorage.getItem("isLoggedin") === true);
  const if_loggedin = localStorage.getItem("isLoggedin");
  console.log(if_loggedin);
  let value;
  if (if_loggedin == "true") {
    value = true;
    console.log(value);
    
  }else{
    value = false;
    console.log(value);
  }
  
  return (
     <>
    {value?(
      <>
    <Navbar setIsLoggedIn={setIsLoggedIn} />
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/experince' element={<Experience/>}/>
      <Route path='/contact' element={<Contact/>}/>
    </Routes>
      </>
      ):(
      <>
      <Routes>
      <Route path='/' element={<Login setIsLoggedIn={setIsLoggedIn} />}/>
      <Route path='/signup' element={<Signup/>}/>
      </Routes>
      </>
    )}
     </>
  );
}

export default App;
