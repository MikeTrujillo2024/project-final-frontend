import { useState } from "react";
import {
  isEmail,
  isName,
  isPass,
  validateField,
  showError,
} from "../../../utils/Validation";
import { register } from "../../../utils/auth";
import { MAX_LENGTH } from "../../../utils/constants";
export default function PopupSignup({ onSign, onSuccess, onError }) {
  const [errorEmail, setErrorEmail] = useState("");
  const [errorPass, setErrorPass] = useState("");
  const [showPassInfo, setShowPassInfo] = useState(false);
  const [errorName, setErrorName] = useState("");
  const [registerError, setRegisterError] = useState("");
  const [data, setData] = useState({
    email: "",
    password: "",
    nameUser: "",
  });

  // validar email
  const handleChangeEmail = (event) => {
    const valueEmail = event.target.value;
    setRegisterError("");
    const result = validateField(valueEmail, isEmail);
    showError(result, setErrorEmail);
    handleChange(event);
  };

  // validar password
  const handleChangePassword = (event) => {
    const valuePassword = event.target.value;
    const resultPAss = validateField(valuePassword, isPass);
    showError(resultPAss, setErrorPass);
    handleChange(event);
  };

  //valid userName
  const handleChangeUserName = (event) => {
    const valueUser = event.target.value;
    const resultUser = validateField(valueUser, isName, MAX_LENGTH);
    showError(resultUser, setErrorName);
    handleChange(event);
  };

  const handleChange = (valor) => {
    const { name, value } = valor.target;
    setData((prevData) => ({ ...prevData, [name]: value }));
  };

  const isFormValid =
    validateField(data.email, isEmail) === "valid" &&
    validateField(data.password, isPass) === "valid" &&
    validateField(data.nameUser, isName, MAX_LENGTH) === "valid";

  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = validateField(data.email, isEmail);
    const password = validateField(data.password, isPass);
    const name = validateField(data.nameUser, isName, MAX_LENGTH);

    showError(email, setErrorEmail);
    showError(password, setErrorPass);
    showError(name, setErrorName);

    if (email === "valid" && password === "valid" && name === "valid") {
      try {
        await register({
          name: data.nameUser,
          email: data.email,
          password: data.password,
        });

        onSuccess();
      } catch (error) {
        if (error.status === 409) {
          setRegisterError(error.message);
        } else {
          onError(error.message);
        }
      }
    }
  };
  return (
    <>
      <form className="popup__form-sigin" onSubmit={handleSubmit} noValidate>
        <div className="popup__wrapper-formInput">
          <label className="popup__form-label" htmlFor="popup__email">
            Correo electrónico
          </label>
          <input
            type="email"
            className="popup__form-input"
            name="email"
            value={data.email}
            id="popup__email"
            onChange={handleChangeEmail}
            placeholder="Introduce tu correo electrónico"
            required
          />
          <span className="popup__form-error popup__form-error_visible">{`${errorEmail}`}</span>
          {registerError && (
            <span className="popup__form-error popup__form-error_visible">
              {registerError}
            </span>
          )}
        </div>

        <div className="popup__wrapper-formInput">
          <label className="popup__form-label" htmlFor="popup__password">
            Contraseña
          </label>
          <input
            type="password"
            className="popup__form-input"
            name="password"
            value={data.password}
            onChange={handleChangePassword}
            onFocus={() => setShowPassInfo(true)}
            onBlur={() => setShowPassInfo(false)}
            id="popup__password"
            placeholder="Introduce tu contraseña"
            required
          />
          <span className="popup__form-error popup__form-error_visible">{`${errorPass}`}</span>
          {showPassInfo && (
            <div className="popup__tooltip">
              <p>La contraseña debe contener:</p>
              <ul>
                <li>Mínimo 8 caracteres.</li>
                <li>Al menos una mayúscula.</li>
                <li>Al menos una minúscula.</li>
                <li>Al menos un número.</li>
              </ul>
            </div>
          )}
        </div>
        <div className="popup__wrapper-formInput">
          <label className="popup__form-label" htmlFor="popup__name">
            Nombre de usuario
          </label>
          <input
            type="text"
            className="popup__form-input"
            name="nameUser"
            value={data.nameUser}
            onChange={handleChangeUserName}
            id="popup__name"
            placeholder="Introduce tu nombre de usuario"
            required
          />
          <span className="popup__form-error popup__form-error_visible">{`${errorName}`}</span>
        </div>
        <div className="popup__button">
          <button
            type="submit"
            className="popup__button-submit"
            disabled={!isFormValid}
          >
            Inscribirse
          </button>
        </div>
      </form>
      <button className="popup__button-link" onClick={onSign}>
        o iniciar sesión
      </button>
    </>
  );
}
