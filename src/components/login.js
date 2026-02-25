import { useState } from "react";
import "./login.css";

const CardBackground = ({ activeview }) => {
  return (
    <div
      className={`card-bg ${activeview === "login" ? "login-pos" : "register-pos"}`}
    />
  );
};

const SocialButtons = () => {
  return (
    <div className="sso">
      <i className="fa-brands fa-facebook"></i>
      <i className="fa-brands fa-twitter"></i>
      <i className="fa-brands fa-linkedin"></i>
    </div>
  );
};

const HeroPanel = ({ type, activeview, title, text, buttonText, ontoggle }) => {
  const isVisible = (activeview === "login" && type === "register") || 
                    (activeview === "register" && type === "login");

  return (
    <div className={`hero ${type} ${isVisible ? "active" : ""}`}>
      <h2>{title}</h2>
      <p>{text}</p>
      <button className="hero-btn" type="button" onClick={ontoggle}>
        {buttonText}
      </button>
    </div>
  );
};

const LoginForm = ({ activeview }) => {
  return (
    <div className={`form login-form ${activeview === "login" ? "active" : ""}`}>
      <h2>Login</h2>
      <SocialButtons />
      <input type="email" placeholder="Email" />
      <input type="password" placeholder="Password" />
      <a href="#">Forgot password?</a>
      <button className="form-btn">LOGIN</button>
     
    </div>
  );
};

const RegisterForm = ({ activeview }) => {
  return (
    <div className={`form register-form ${activeview === "register" ? "active" : ""}`}>
      <h2>Sign Up</h2>
      <SocialButtons />
      <input type="text" placeholder="Full Name" />
      <input type="email" placeholder="Email" />
      <input type="password" placeholder="Password" />
      <button className="form-btn">SIGN UP</button>
    
    </div>
  );
};

export const Login = () => {
  const [activeView, setActiveView] = useState("login");

  const toggleView = () =>
    setActiveView(activeView === "login" ? "register" : "login");

  return (
    <div className="login-container">
      <div className="card">
        <CardBackground activeview={activeView} />

        {/* Purple Section Content */}
        <HeroPanel
          type="register"
          activeview={activeView}
          title="Welcome Back"
          text="Login to continue"
          buttonText="LOGIN"
          ontoggle={toggleView}
        />

        <HeroPanel
          type="login"
          activeview={activeView}
          title="Hello There"
          text="Create your account"
          buttonText="SIGN UP"
          ontoggle={toggleView}
        />

        {/* White Section Content */}
        <LoginForm activeview={activeView} />
        <RegisterForm activeview={activeView} />
      </div>
    </div>
  );
};