import React, { useState } from "react";
import s from "./style.module.css";
import type { IFormAuth } from "../../interfaces/forms";
import { login } from "../../api/auth/login";
import { Routes } from "../../enums/routes";
import { useNavigate } from "react-router-dom";

export const LoginForm = () => {
  const [userForm, setUserForm] = useState<IFormAuth>({
    username: "",
    password: "",
  });
  const [error, setError] = useState<string | null>(null);
  const navigation = useNavigate();

  const handleClick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUserForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const result = await login(userForm);
    if ("error" in result) {
      setError(result.error || "Incorrect password/login");
    } else {
      navigation(Routes.DASHBOARD);
    }
  };

  return (
    <div className={s.wrapper}>
      <form className={s.card} onSubmit={handleSubmit}>
        <h2 className={s.title}>Authorization</h2>
        <p className={s.subtitle}>Log in or register to continue.</p>
        <div className={s.fields}>
          <input
            name="username"
            type="text"
            placeholder="Username"
            className={s.input}
            value={userForm.username}
            onChange={handleClick}
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={userForm.password}
            className={s.input}
            onChange={handleClick}
          />
        </div>
        <button className={s.button} type="submit">
          Continue
        </button>
        <p className={s.hint}>
          Use a strong password that you don&apos;t reuse on other services.
        </p>
        {error && (
          <p className={s.hint} style={{ color: "#f97373" }}>
            {error}
          </p>
        )}
      </form>
    </div>
  );
};