import React from "react";
import LoginForm from "../components/form/LoginForm";
import HeaderInput from "../components/form/HeaderInput";
import { login } from "../utils/api";
import { LocaleContext } from "../contexts/LocaleContext";

function LoginPage(props) {
  const { locale } = React.useContext(LocaleContext);
  async function onLoginHandler(user) {
    const { error, data } = await login(user);

    if (!error) {
      props.loginSuccess(data);
    }
  }

  return (
    <div className="flex items-center justify-center">
      <HeaderInput title={locale === "id" ? "Masuk" : "Login"}>
        <LoginForm login={onLoginHandler} />
      </HeaderInput>
    </div>
  );
}

export default LoginPage;
