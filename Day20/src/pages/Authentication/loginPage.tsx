import styles from "./authentication.module.css";
import { useState } from "react";
import { Link } from "react-router-dom";
function LoginPage() {
  const [email, setEmail] = useState<string>();
  const [password, setPassword] = useState<string>();
  const [error, setError] = useState<Record<string, string>>();
  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError({});
    const emailRegex = /^[a-zA-Z0-9.]+@[a-zA-Z0-9]+\.[a-z]{2,}$/;
    if (!email || !emailRegex.test(email))
      setError({ email: "Email is not valid" });
    if (!password) setError({ password: "Invalid password" });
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
              <label htmlFor="email">Email</label>
              <input
                type="text"
                required
                name="email"
                value={email || ""}
                onChange={(e) => setEmail(e.target.value)}
              />
              {error && error.email && (
                <span className={styles.errorMsg}>{error.email}</span>
              )}
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="password">Password</label>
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
            <button type="submit" className={styles.submitButton}>
              Log in
            </button>
          </form>
        </div>
        <div className={styles.newUserQueryDiv}>
          <span>New User ?</span> <Link to="/signup" className={styles.signupQuery}>Sign up</Link>{" "}
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
