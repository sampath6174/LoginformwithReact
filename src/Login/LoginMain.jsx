import { useState } from "react";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import LoginPoster from "./LoginPoster";
import RegisterPoster from "./RegisterPoster";
import "./Login.css";

const LoginMain = () => {
  const [isRegister, setIsRegister] = useState(false);

  return (
    <div className="loginPage">

      <div className="authContainer">

        {/* REGISTER FORM */}
        <div className="registerSide">
          <RegisterForm
            onSignIn={() => setIsRegister(false)}
          />
        </div>

        {/* LOGIN FORM */}
        <div className="loginSide">
          <LoginForm
            onSignUp={() => setIsRegister(true)}
          />
        </div>

        {/* LOGIN POSTER */}
        <div
          className={`posterSide loginPoster ${
            isRegister ? "loginPosterMove" : ""
          }`}
        >
          <LoginPoster />
        </div>

        {/* REGISTER POSTER */}
        <div
          className={`posterSide registerPoster ${
            isRegister ? "registerPosterMove" : ""
          }`}
        >
          <RegisterPoster />
        </div>

      </div>

    </div>
  );
};

export default LoginMain;