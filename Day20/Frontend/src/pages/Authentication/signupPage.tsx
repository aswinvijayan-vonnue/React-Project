import styles from "./authentication.module.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import type { RoleType } from "../../types/types";
import { signup } from "../../api/authApi";
import useAuth from "../../hooks/sessionHook";
export type InputDataType = {
  email: string;
  password: string;
  role: RoleType;
  name: string;
};
const SignUpPage = () => {
  const [email, setEmail] = useState<string>();
  const [password, setPassword] = useState<string>();
  const [role, setRole] = useState<RoleType>("DEVELOPER");
  const [name, setName] = useState<string>();
  const [error, setError] = useState<Record<string, string>>({});
  const { handleLogin } = useAuth();
  const navigate = useNavigate();
  const validateData = (data: InputDataType) => {
    console.log(data);
    const newErrors: Record<string, string> = {};
    const emailRegex = /^[a-zA-Z0-9.]+@[a-zA-Z0-9]+\.[a-z]{2,}$/;
    if (!data.name.trim()) newErrors.name = "Name field is required";
    if (!data.email.trim() || !emailRegex.test(data.email))
      newErrors.email = "Invalid email";
    if (!data.password.trim()) {
      newErrors.password = "Invalid password entry";
    } else if (data.password.length < 8)
      newErrors.password = "Password should contain atleast 8 characters";
    if (!(data.role == "DEVELOPER" || data.role == "MANAGER")) setRole("GUEST");
    setError(newErrors);
    console.log(newErrors);

    return Object.keys(error).length === 0;
  };
  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError({});
    const data = { email, password, role, name } as InputDataType;
    const isValid = validateData(data as InputDataType);
    if (!isValid) return;
    console.log(error);
    setEmail("");
    setPassword("");
    setName("");
    setRole("DEVELOPER");
    signup(data)
      .then((res) => {
        handleLogin(res.payload.token);
        navigate("/");
      })
      .catch((error) =>
        error instanceof Error
          ? console.log(error.message)
          : console.log("Login failed"),
      );

    e.currentTarget.reset();
  };
  return (
    <div className={styles.loginPage}>
      <div className={styles.loginContainer}>
        <h2 className={styles.loginHeader}>Sign up</h2>
        <div className={styles.loginFormContainer}>
          <form className={styles.loginForm} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label htmlFor="name" className={styles.loginLabel}>
                Name
              </label>
              <input
                type="text"
                required
                name="name"
                value={name || ""}
                onChange={(e) => setName(e.target.value)}
              />
              {error && error.name && (
                <span className={styles.errorMsg}>{error.name}</span>
              )}
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.loginLabel}>
                Email
              </label>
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
            <div className={styles.formGroup}>
              <label htmlFor="role" className={styles.loginLabel}>
                Role
              </label>
              <select
                name="role"
                id="role"
                onChange={(e) => setRole(e.target.value as RoleType)}
                value={role}
              >
                <option value="DEVELOPER">Developer</option>
                <option value="MANAGER">Manager</option>
              </select>
              {error && error.role && (
                <span className={styles.errorMsg}>{error.role}</span>
              )}
            </div>
            <button type="submit" className={styles.logInButton}>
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
