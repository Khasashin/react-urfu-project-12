import {
  Alert,
  Button,
  Container,
  Paper,
  PasswordInput,
  Stack,
  TextInput,
  Title,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { HttpError, request } from "../api/client.js";
import useAuthStore from "../store/useAuthStore.js";

const SignupPage = () => {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const [signupError, setSignupError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm({
    initialValues: {
      username: "",
      password: "",
      confirmPassword: "",
    },
    validate: {
      username: (value) => {
        const trimmed = value.trim();
        if (!trimmed) {
          return "Обязательное поле";
        }
        if (trimmed.length < 3 || trimmed.length > 20) {
          return "От 3 до 20 символов";
        }
        return null;
      },
      password: (value) => {
        if (!value) {
          return "Обязательное поле";
        }
        if (value.length < 6) {
          return "Не менее 6 символов";
        }
        return null;
      },
      confirmPassword: (value, values) => {
        if (!value) {
          return "Обязательное поле";
        }
        if (value !== values.password) {
          return "Пароли должны совпадать";
        }
        return null;
      },
    },
  });

  const handleSubmit = async ({ username, password }) => {
    setSignupError(null);
    setIsSubmitting(true);

    try {
      const data = await request("POST", "/signup", {
        body: { username: username.trim(), password },
      });
      login({ token: data.token, username: data.username });
      navigate("/", { replace: true });
    } catch (error) {
      if (error instanceof HttpError && error.status === 409) {
        setSignupError("Такой пользователь уже существует");
      } else {
        setSignupError("Ошибка соединения");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container size="xs" py="xl">
      <Paper withBorder shadow="sm" p="xl" radius="md">
        <Title order={2} ta="center" mb="lg">
          Регистрация
        </Title>
        <form onSubmit={form.onSubmit(handleSubmit)} noValidate>
          <Stack>
            <TextInput
              id="username"
              name="username"
              label="Имя пользователя"
              placeholder="От 3 до 20 символов"
              autoComplete="username"
              disabled={isSubmitting}
              {...form.getInputProps("username")}
            />
            <PasswordInput
              id="password"
              name="password"
              label="Пароль"
              placeholder="Не менее 6 символов"
              autoComplete="new-password"
              disabled={isSubmitting}
              {...form.getInputProps("password")}
            />
            <PasswordInput
              id="confirmPassword"
              name="confirmPassword"
              label="Подтвердите пароль"
              placeholder="Пароли должны совпадать"
              autoComplete="new-password"
              disabled={isSubmitting}
              {...form.getInputProps("confirmPassword")}
            />
            {signupError && (
              <Alert color="red" variant="light" role="alert">
                {signupError}
              </Alert>
            )}
            <Button type="submit" fullWidth mt="sm" loading={isSubmitting}>
              Зарегистрироваться
            </Button>
          </Stack>
        </form>
      </Paper>
    </Container>
  );
};

export default SignupPage;
