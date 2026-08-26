import "./Login.css";
import googleImg from "../assets/search.png";

const LoginForm = ({ onSignUp }) => {
  return (
    <div className="LoginContainer">

      <form className="LoginForm">

        {/* HEADING */}
        <div className="loginHeading">
          <h3>Sign in</h3>
        </div>

        {/* PARAGRAPH */}
        <div className="loginPara">
          Enter Your Credentials To Access Your Account!.
        </div>

        {/* USERNAME */}
        <div className="userName">

          <span className="userText">
            Enter Username:
          </span>

          <div className="input-group flex-nowrap">

            <span className="input-group-text">
              @
            </span>

            <input
              type="text"
              className="form-control"
              placeholder="Username"
            />

          </div>

        </div>

        {/* PASSWORD */}
        <div className="password">

          <span className="passwordText">
            Enter Password:
          </span>

          <div className="input-group flex-nowrap">

            <span className="input-group-text">
              🔒︎
            </span>

            <input
              type="password"
              className="form-control"
              placeholder="Password"
            />

          </div>

        </div>

        {/* REMEMBER / FORGOT */}
        <div className="rememberAndForgot">

          <div className="rememberMe">
            <input type="checkbox" />
            <span>Remember Me</span>
          </div>

          <a className="forgotId">
            Forgot Password?
          </a>

        </div>

        {/* LOGIN BUTTON */}
        <button className="loginBtn">
          Login
        </button>

        {/* OR */}
        <div className="hrAndOr">

          <div className="hr">
            <hr />
          </div>

          <div className="or">
            or
          </div>

        </div>

        {/* GOOGLE */}
        <div className="loginGoogle">

          <div className="googleImg">
            <img
              src={googleImg}
              alt="google"
            />
          </div>

          <p>
            Login With Google
          </p>

        </div>

        {/* SIGN UP */}
        <div className="toSignup">

          Dont have an account?{" "}

          <a onClick={onSignUp} style={{color:"blue"}}>
            Sign Up
          </a>

        </div>

      </form>

    </div>
  );
};

export default LoginForm;