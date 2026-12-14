import {
  AuthHeader,
  ChangeMethodButton,
  ErrorMessage,
  Input,
  InputContainer,
  LoginContainer,
  LoginPageContainer,
  PasswordToggle,
  PasswordWrapper,
  SuccessMessage,
  ValidationButton,
  ValidationContainer,
} from "./styles";
import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import { useForm } from "react-hook-form";
import { api } from "../../lib/axios";
import { useNavigate } from "react-router-dom";
import { Eye, EyeSlash, MusicNotes } from "phosphor-react";

const formConfiguration = zod.object({
  Email: zod
    .string()
    .trim()
    .min(1, { message: "O e-mail é obrigatório" })
    .email({ message: "E-mail inválido" }),
  senha: zod
    .string()
    .min(6, { message: "A senha deve ter no mínimo 6 caracteres" })
    .max(50, { message: "O máximo de caracteres é 50" }),
});

type FormConfigurationType = zod.infer<typeof formConfiguration>;

export function Authenticate() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"Login" | "Register">("Login");
  const [showPassword, setShowPassword] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<FormConfigurationType>({
    resolver: zodResolver(formConfiguration),
  });

  useEffect(() => {
    const jwt = localStorage.getItem("jwt");
    if (jwt) {
      navigate("/Home");
    }
  }, [navigate]);

  function handleChangeMethod() {
    clearErrors();
    setSuccessMessage(null);
    setMode((prev) => (prev === "Login" ? "Register" : "Login"));
  }

  async function handleConfigurationForm(data: FormConfigurationType) {
    setSuccessMessage(null);
    if (mode === "Register") {
      await handleRegister(data);
    } else {
      await handleLogin(data);
    }
  }

  async function handleLogin(data: FormConfigurationType) {
    try {
      const response = await api.post("/tokens", {
        email: data.Email,
        password: data.senha,
      });

      const jwt = response.data.token;
      if (!jwt) {
        setError("Email", {
          type: "manual",
          message: "Não foi possível autenticar. Tente novamente.",
        });
        return;
      }

      localStorage.setItem("jwt", jwt);
      reset({ Email: "", senha: "" });
      navigate("/Home");
    } catch {
      setError("Email", {
        type: "manual",
        message: "Credenciais inválidas ou servidor indisponível.",
      });
    }
  }

  async function handleRegister(data: FormConfigurationType) {
    try {
      await api.post("/users", {
        email: data.Email,
        password: data.senha,
      });

      reset({ Email: "", senha: "" });
      setSuccessMessage("Conta criada com sucesso! Faça login para continuar.");
      setMode("Login");
    } catch (error: unknown) {
      const err = error as {
        response?: { status?: number; data?: { message?: string } };
      };
      const apiMessage = err?.response?.data?.message;

      if (err?.response?.status === 400 && apiMessage) {
        setError("Email", {
          type: "manual",
          message: apiMessage,
        });
      } else {
        setError("Email", {
          type: "manual",
          message: "Não foi possível criar a conta. Tente novamente mais tarde.",
        });
      }
    }
  }

  return (
    <LoginPageContainer>
      <LoginContainer onSubmit={handleSubmit(handleConfigurationForm)} noValidate>
        <AuthHeader>
          <div className="badge">
            <MusicNotes size={24} weight="fill" />
          </div>
          <h1>{mode === "Login" ? "Bem-vindo de volta" : "Crie sua conta"}</h1>
          <p>
            {mode === "Login"
              ? "Entre para acessar suas músicas e playlists."
              : "Cadastre-se para montar sua playlist personalizada."}
          </p>
        </AuthHeader>

        {successMessage && <SuccessMessage>{successMessage}</SuccessMessage>}

        <InputContainer>
          <label htmlFor="auth-email">E-mail</label>
          <Input
            id="auth-email"
            type="email"
            autoComplete="email"
            placeholder="seu@email.com"
            {...register("Email")}
          />
          {errors.Email && <ErrorMessage>{errors.Email.message}</ErrorMessage>}
        </InputContainer>

        <InputContainer>
          <label htmlFor="auth-password">Senha</label>
          <PasswordWrapper>
            <Input
              id="auth-password"
              type={showPassword ? "text" : "password"}
              autoComplete={
                mode === "Login" ? "current-password" : "new-password"
              }
              placeholder="Digite sua senha"
              {...register("senha")}
            />
            <PasswordToggle
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
            >
              {showPassword ? <EyeSlash size={18} /> : <Eye size={18} />}
            </PasswordToggle>
          </PasswordWrapper>
          {errors.senha && <ErrorMessage>{errors.senha.message}</ErrorMessage>}
        </InputContainer>

        <ValidationContainer>
          <ValidationButton type="submit" disabled={isSubmitting}>
            {isSubmitting
              ? "Processando..."
              : mode === "Login"
                ? "Entrar"
                : "Criar conta"}
          </ValidationButton>

          <ChangeMethodButton type="button" onClick={handleChangeMethod}>
            {mode === "Login"
              ? "Não tem conta? Cadastre-se"
              : "Já possui conta? Fazer login"}
          </ChangeMethodButton>
        </ValidationContainer>
      </LoginContainer>
    </LoginPageContainer>
  );
}
