import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import * as yup from "yup";
import Cookies from "universal-cookie";
import { registerUser, saveSession } from "../redux/appSlice";
import axios from "axios";
import { jwtDecode } from "jwt-decode";

const compressPhoto = async (file) => {
  const image = await createImageBitmap(file);
  const scale = Math.min(1, 512 / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
  image.close();

  let quality = 0.7;
  let dataUrl = canvas.toDataURL("image/jpeg", quality);
  while (dataUrl.length > 100_000 && quality > 0.2) {
    quality -= 0.1;
    dataUrl = canvas.toDataURL("image/jpeg", quality);
  }
  return dataUrl;
};

const Register = () => {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const cookies = new Cookies();
  const navigate = useNavigate();
  const [formError, setFormError] = useState("");
  const [photo, setPhoto] = useState("");
  const formik = useFormik({
    initialValues: { firstName: "", lastName: "", email: "", password: "" },
    validationSchema: yup.object({
      firstName: yup
        .string()
        .min(2, "Use at least 2 characters")
        .required("First name is required"),
      lastName: yup
        .string()
        .min(2, "Use at least 2 characters")
        .required("Last name is required"),
      email: yup
        .string()
        .email("Enter a valid email")
        .required("Email is required"),
      password: yup
        .string()
        .min(6, "Use at least 6 characters")
        .required("Password is required"),
    }),
    onSubmit: async (values) => {
      setFormError("");
      const body = {
        firstname: values.firstName,
        lastname: values.lastName,
        email: values.email,
        password: values.password,
        photo,
      };
      try {
        const response = await axios.post(
          `${import.meta.env.VITE_BASE_URL}/register`,
          body,
        );
        
        const token = response.data.data.token;
        const tokenInfo = jwtDecode(token);
        cookies.set("token", token, { expires: new Date(tokenInfo.exp * 1000) });

        const session = {
          firstName: values.firstName,
          lastName: values.lastName,
          email: values.email.trim().toLowerCase(),
        };
        dispatch(registerUser(session));
        saveSession(session);
        navigate("/pricing", { replace: true });
      } catch (error) {
        setFormError(
          error.response?.data?.message ||
            error.response?.data?.error ||
            "Could not create your account. Please check your details and try again.",
        );
      }
    },
  });

  if (user) return <Navigate to="/dashboard" replace />;

  const field = (name, label, type = "text", autoComplete) => (
    <label className="auth-field" htmlFor={name} key={name}>
      <span>{label}</span>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        value={formik.values[name]}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        placeholder={label}
        aria-invalid={formik.touched[name] && Boolean(formik.errors[name])}
      />
      {formik.touched[name] && formik.errors[name] && (
        <small>{formik.errors[name]}</small>
      )}
    </label>
  );

  return (
    <main className="auth-page">
      <Link to="/dashboard" className="auth-brand">
        <span className="brand-mark">U</span> userdesk
      </Link>
      <section className="auth-card">
        <div className="auth-eyebrow">GET STARTED</div>
        <h1>Create your account</h1>
        <p className="auth-intro">
          A calmer way to keep your people and work in sync.
        </p>
        <form onSubmit={formik.handleSubmit} noValidate>
          {formError && (
            <div className="auth-error" role="alert">
              {formError}
            </div>
          )}
          <div className="auth-name-grid">
            {field("firstName", "First name", "text", "given-name")}
            {field("lastName", "Last name", "text", "family-name")}
          </div>
          {field("email", "Work email", "email", "email")}
          {field("password", "Password", "password", "new-password")}
          <label className="auth-field" htmlFor="photo">
            <span>Profile photo</span>
            <input
              id="photo"
              name="photo"
              type="file"
              accept="image/*"
              onChange={async (event) => {
                const file = event.currentTarget.files?.[0];
                if (!file) {
                  setPhoto("");
                  return;
                }
                setPhoto(await compressPhoto(file));
              }}
            />
          </label>
          <button className="auth-submit" type="submit">
            Create account <span aria-hidden="true">→</span>
          </button>
        </form>
        <p className="auth-switch">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
        <p className="auth-terms">
          By continuing, you agree to our Terms of Service and Privacy Policy.
        </p>
      </section>
      <div className="auth-footer">
        © 2026 Userdesk <span>•</span> People, thoughtfully managed.
      </div>
    </main>
  );
};

export default Register;
