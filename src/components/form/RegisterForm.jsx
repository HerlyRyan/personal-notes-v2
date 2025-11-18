import { Link } from "react-router-dom";
import SubmitButton from "../button/SubmitButton";
import useInput from "../../hooks/useInput";
import React from "react";
import { LocaleContext } from "../../contexts/LocaleContext";

function RegisterForm(props) {
  const [name, onNameChange] = useInput("");
  const [email, onEmailChange] = useInput("");
  const [password, onPasswordChange] = useInput("");
  const [confirmPassword, onConfirmPasswordChange] = useInput("");
  const { locale } = React.useContext(LocaleContext);

  const onSubmitHandler = (event) => {
    event.preventDefault();
    if (password === confirmPassword) {
      props.register({ name, email, password });
      return;
    }

    return alert("Password Tidak cocok");
  };

  return (
    <form onSubmit={onSubmitHandler} className="max-w-full">
      <div className="flex flex-col">
        <label htmlFor="name">Nama</label>
        <input
          name="name"
          type="text"
          value={name}
          onChange={onNameChange}
          placeholder={
            locale === "id" ? "Isi nama..." : "Fill name..."
          }
          className="border p-2 rounded w-full mb-2 switch-border"
        />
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
        <label htmlFor="confirm-password">Konfirmasi Password</label>
        <input
          name="confirm-password"
          type="confirm-password"
          value={confirmPassword}
          onChange={onConfirmPasswordChange}
          placeholder={
            locale === "id" ? "Konfirmasi password..." : "Confirm password..."
          }
          className="border p-2 rounded w-full mb-2 switch-border"
        />
      </div>
      <div className="w-full flex gap-2 justify-end">
        <div className="flex items-center gap-2">
          {
            locale === "id" ? "Punya akun?" : "Have account?"
          }
          <button className="border-2 p-2 switch-border">
            <Link to={"/"}>{
            locale === "id" ? "Masuk" : "Login"
          }</Link>
          </button>
        </div>
        <SubmitButton title={
            locale === "id" ? "Daftar" : "Register"
          } />
      </div>
    </form>
  );
}

export default RegisterForm;
