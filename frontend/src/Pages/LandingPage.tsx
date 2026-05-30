import { Link } from "react-router-dom"

function LandingPage(){
    return (<>
       <h1>Logga in</h1>
    <form action="http://localhost:8080/login" method="post">
      <label>
        E-postadress
        <input
          name="email"
          placeholder="E-postadress"
          value=""
        />
      </label>
      <label>
        Lösenord
        <input
          name="password"
          placeholder="Lösenord"
          type="password"
          value=""
        />
      </label>
      <input type="submit" value="Skicka" />
    </form>
    <h2><Link to="/register">Register</Link></h2>
    </>)
}

export default LandingPage