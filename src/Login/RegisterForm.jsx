import "./Register.css";
import googleImg from "../assets/search.png";

const RegisterForm = ({ onSignIn }) => {
  return (
    <div className="registercontainer">

      <form className="RegisterForm">

        {/* HEADING */}
        <div className="registerHeading">
          <h3>Register Now</h3>
        </div>

        {/* PARAGRAPH */}
        <div className="registerPara">
          Create your account to start your personalized
          learning journey!
        </div>

        {/* USERNAME */}
        <div className="registerUsername">

          <span className="registerUsernameText">
            Enter Username:
          </span>

          <div className="registerInputGroup">

            <span className="registerInputIcon">
              @
            </span>

            <input
              type="text"
              className="registerInput"
              placeholder="Username"
            />

          </div>

        </div>

        {/* EMAIL */}
        <div className="registerEmail">

          <span className="registerEmailText">
            Enter Email:
          </span>

          <div className="registerInputGroup">

            <span className="registerInputIcon">
              @
            </span>

            <input
              type="email"
              className="registerInput"
              placeholder="Email"
            />

          </div>

        </div>

        {/* PASSWORD */}
        <div className="registerPassword">

          <span className="registerPasswordText">
            Enter Password:
          </span>

          <div className="registerInputGroup">

            <span className="registerInputIcon">
              🔒︎
            </span>

            <input
              type="password"
              className="registerInput"
              placeholder="Password"
            />

          </div>

        </div>

        {/* CONFIRM PASSWORD */}
        <div className="registerConfirmPassword">

          <span className="registerConfirmPasswordText">
            Confirm Password:
          </span>

          <div className="registerInputGroup">

            <span className="registerInputIcon">
              🔒︎
            </span>

            <input
              type="password"
              className="registerInput"
              placeholder="Confirm Password"
            />

          </div>

        </div>

        {/* REGISTER BUTTON */}
        <button className="registerBtn">
          Register
        </button>

        {/* OR */}
        <div className="registerHrAndOr">

          <div className="registerHr">
            <hr />
          </div>

          <div className="registerOr">
            or
          </div>

        </div>

        {/* GOOGLE */}
        <div className="registerGoogle">

          <div className="registerGoogleImg">

            <img
              src={googleImg}
              alt="google"
            />

          </div>

          <p>
            Register With Google
          </p>

        </div>

        {/* SIGN IN */}
        <div className="registerToLogin">

          Already have an account?{" "}

          <a onClick={onSignIn} style={{color:"blue"}}>
            Sign In
          </a>

        </div>

      </form>

    </div>
  );
};

export default RegisterForm;