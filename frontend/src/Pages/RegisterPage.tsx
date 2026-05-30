function RegisterPage(){
    return (<>
         <form action="http://localhost:8080/register" method="post">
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
    </>)
}

export default RegisterPage