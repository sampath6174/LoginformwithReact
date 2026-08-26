import loginPoster from "../assets/LoginPoster.png";
import "./LoginPoster.css";

const LoginPoster = () => {
    return (
        <div className="loginPosterContainer">
            <img src={loginPoster} alt="Login Poster" />
        </div>
    );
};

export default LoginPoster;