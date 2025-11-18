import React from "react";
import HeaderInput from "../components/form/HeaderInput";
import RegisterForm from "../components/form/RegisterForm";
import { useNavigate } from "react-router-dom";
import { register } from "../utils/api";
import { LocaleContext } from "../contexts/LocaleContext";

function RegisterPage() {
  const { locale } = React.useContext(LocaleContext);
  const navigate = useNavigate();

  async function onRegisterHandler(user) {
    const { error } = await register(user);

    if (!error) {
      navigate("/");
    }
  }

  return (
    <div className="flex items-center justify-center">
      <HeaderInput title={locale === "id" ? "Daftar Akun Baru" : "Register New Account"}>
        <RegisterForm register={onRegisterHandler} />
      </HeaderInput>
    </div>
  );
}

export default RegisterPage;
