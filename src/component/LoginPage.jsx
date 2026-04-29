import React from 'react'
import "../Styles/LoginPage.css"

const LoginPage = () => {
   return (
    <div className="login-wrapper">
      <div className="login-card">
        <h2>Account Login</h2>

        <form>
          <div className="input-group">
            <input type="email" placeholder="Email" />
          </div>

          <div className="input-group">
            <input type="password" placeholder="Password" />
          </div>

          <button type="submit" className="submit">
            LOG IN
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage
