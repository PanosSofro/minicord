import { useState } from "react"

interface Account {
  username: string,
  password: string
}

function RegisterPage(){
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  async function handleSubmit(e: any){
    e.preventDefault
    
    const newAccount: Account = {
      username: username,
      password: password
    }

    await fetch('http://localhost:8080/register', {
      method: 'POST',
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newAccount)
    })
  }

    return (<>
      <label>
        username
        <input
          name="username"
          placeholder="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </label>
      <label>
        Lösenord
        <input
          name="password"
          placeholder="Lösenord"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </label>
      <input type="submit" value="Skicka" onClick={handleSubmit}/>
    </>)
}

export default RegisterPage