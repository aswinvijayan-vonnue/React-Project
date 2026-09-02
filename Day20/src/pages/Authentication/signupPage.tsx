import styles from "./authentication.module.css";
import { Link } from "react-router-dom";
import { useState } from "react";

type RoleType = "MANAGER" | "DEVELOPER";
type InputDataType = {
  email: string;
  password: string;
  role: RoleType;
};
const SignUpPage = () => {
  const [email, setEmail] = useState<string>();
  const [password, setPassword] = useState<string>();
  const [role, setRole] = useState<RoleType>();
  const [error, setError] = useState<Record<string, string>>({});
  const validateData = (data: InputDataType) => {
    console.log(data);
    const emailRegex = /^[a-zA-Z0-9.]+@[a-zA-Z0-9]+\.[a-z]{2,}$/;
    if (!data.email.trim() || !emailRegex.test(data.email))
      setError({ email: "Invalid email" });
    if (!data.password.trim()) {
      setError({ password: "Invalid password entry" });
    } else if (data.password.length < 8)
      setError({ password: "Password should contain atleast 8 characters" });
  };
  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError({});
    const data= { email, password, role } as InputDataType;
    validateData( data as InputDataType);
    const hasError=Object.keys(error).length>0;
    if(hasError) return;
    console.log(error);
    setEmail("");
    setPassword("");
    setRole("DEVELOPER");

    e.currentTarget.reset();
  };
  return (
    <div className={styles.loginPage}>
      <div className={styles.loginContainer}>
        <h2 className={styles.loginHeader}>Sign up</h2>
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
            <div className={styles.formGroup}>
              <label htmlFor="role">Role</label>
              <select
                name="role"
                id="role"
                onChange={(e) => setRole(e.target.role as RoleType)}
                defaultValue="DEVELOPER"
              >
                <option value="DEVELOPER">Developer</option>
                <option value="MANAGER">Manager</option>
              </select>
            </div>
            <button type="submit" className={styles.submitButton}>
              Signup
            </button>
          </form>
        </div>
        <div className={styles.newUserQueryDiv}>
          <span>Already registered ?</span>{" "}
          <Link to="/login" className={styles.signupQuery}>
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
