import { Link } from "react-router-dom";
import SubmitButton from "../button/SubmitButton";
import useInput from "../../hooks/useInput";
import React from "react";
import { LocaleContext } from "../../contexts/LocaleContext";

function LoginForm(props) {
  const [email, onEmailChange] = useInput("");
  const [password, onPasswordChange] = useInput("");

  const {locale} = React.useContext(LocaleContext)

  const onSubmitHandler = (event) => {
    event.preventDefault();
    props.login({ email, password });
  };

  return (
    <form onSubmit={onSubmitHandler} className="max-w-full">
      <div className="flex flex-col">
        <label htmlFor="email">Email</label>
        <input
          name="email"
          type="email"
          value={email}
          onChange={onEmailChange}
          placeholder={
            locale === "id" ? "Isi email..." : "Fill email..."
          }
          className="border p-2 rounded w-full mb-2 switch-border"
        />
        <label htmlFor="password">Password</label>
        <input
          name="password"
          type="password"
          value={password}
          onChange={onPasswordChange}
          placeholder={
            locale === "id" ? "Isi password..." : "Fill password..."
          }
          className="border p-2 rounded w-full mb-2 switch-border"
        />
      </div>
      <div className="w-full flex gap-2 justify-end">
        <div className="flex items-center gap-2">
          <p>{
            locale === "id" ? "Belum Punya Akun?" : "Don't Have Account?"
          }</p>
          <button className="border-2 p-2 switch-border">
            <Link to={"/register"}>{
            locale === "id" ? "Daftar Akun" : "Create Account"
          }</Link>
          </button>
        </div>
        <SubmitButton title={
            locale === "id" ? "Masuk" : "Login"
          } />
      </div>
    </form>
  );
}

export default LoginForm;
