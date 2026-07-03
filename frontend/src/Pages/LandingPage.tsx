import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"

interface Account {
  username: string,
  password: string
}

function LandingPage(){
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate();

     async function handleSubmit(e: any){
      e.preventDefault()
    
      const newAccount: Account = {
        username: username,
        password: password
      }

   const res = await fetch('http://localhost:8080/login', {
      method: 'POST',
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newAccount)
    })  

    if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Inloggningen misslyckades');
      }

      

      console.log()

    navigate('/dashboard')


  }

    return (<>
       <h1>Log in</h1>
    <form action="http://localhost:8080/login" method="post">
      <label>
        Username
        <input
          name="username"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </label>
      <label>
        Password
        <input
          name="password"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </label>
      <input type="submit" value="Skicka" onClick={handleSubmit}/>
    </form>
    <h2><Link to="/register">Register</Link></h2>
    </>)
}

export default LandingPage