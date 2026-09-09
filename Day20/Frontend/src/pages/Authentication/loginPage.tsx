import styles from "./authentication.module.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../../api/authApi";
import useAuth from "../../hooks/sessionHook";
function LoginPage() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<Record<string, string>>({});
  const navigate = useNavigate();
  const { handleLogin } = useAuth();
  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError({});
    const emailRegex = /^[a-zA-Z0-9.]+@[a-zA-Z0-9]+\.[a-z]{2,}$/;
    if (!email || !emailRegex.test(email))
      setError({ email: "Email is not valid" });
    if (!password || !password.trim())
      setError({ password: "Invalid password" });
    const hasError = Object.keys(error).length > 0;
    if (hasError) return;
    login({ email, password })
      .then((res) => {
        navigate("/");
        handleLogin(res.payload.token);
      })
      .catch((error) =>
        error instanceof Error
          ? console.log(error.message)
          : console.log("Login failed"),
      );
    setEmail("");
    setPassword("");

    e.currentTarget.reset();
  };
  return (
    <div className={styles.loginPage}>
      <div className={styles.loginContainer}>
        <h2 className={styles.loginHeader}>Login</h2>
        <div className={styles.loginFormContainer}>
          <form className={styles.loginForm} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.loginLabel}>
                Email
              </label>
              <input
                type="text"
                required
                id="email"
                name="email"
                value={email || ""}
                onChange={(e) => setEmail(e.target.value)}
              />
              {error && error.email && (
                <span className={styles.errorMsg}>{error.email}</span>
              )}
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="password" className={styles.loginLabel}>
                Password
              </label>
              <input
                type="password"
                required
                id="password"
                value={password || ""}
                name="password"
                onChange={(e) => setPassword(e.target.value)}
              />
              {error && error.password && (
                <span className={styles.errorMsg}>{error.password}</span>
              )}
            </div>
            <button type="submit" className={styles.logInButton}>
              Log in
            </button>
          </form>
        </div>
        <div className={styles.newUserQueryDiv}>
          <span>New User ?</span>{" "}
          <span
            onClick={() => navigate("/signup")}
            style={{ cursor: "pointer", textDecoration: "underline" }}
          >
            Sign up
          </span>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
