import { useState } from 'react'
import './App.css'
function App() {
    const [showPassword, setShowPassword] = useState(false);
    function handleClick(){
        setShowPassword(!showPassword);
        console.log("password changed");
        console.log(showPassword);
    }
    
  return(
    <div>
        <h1>Hello, welcome to my website</h1>
        <div className="input-container">
            <input placeholder="email"/>
            <input placeholder="password" 
             type = {showPassword ? 'text' : 'password'}/>
        </div>
        <div className="show-password-container">
            <button
            onClick={handleClick}
            >Show Password</button>
        </div>
        <div className="button-container">
        <button>Log in</button>
        <button>Sign up</button>
        </div>
    </div>
    

  );
}

export default App
