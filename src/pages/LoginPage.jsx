import {
  Alert,
  Anchor,
  Button,
  Container,
  Paper,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { HttpError, request } from "../api/client.js";
import useAuthStore from "../store/useAuthStore.js";

const LoginPage = () => {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const [authError, setAuthError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm({
    initialValues: {
      username: "",
      password: "",
    },
  });

  const handleSubmit = async (values) => {
    setAuthError(null);
    setIsSubmitting(true);

    try {
      const data = await request("POST", "/login", { body: values });
      login({ token: data.token, username: data.username });
      navigate("/", { replace: true });
    } catch (error) {
      if (error instanceof HttpError && error.status === 401) {
        setAuthError("Неверные имя пользователя или пароль");
      } else {
        setAuthError("Ошибка соединения");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container size="xs" py="xl">
      <Paper withBorder shadow="sm" p="xl" radius="md">
        <Title order={2} ta="center" mb="lg">
          Войти
        </Title>
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack>
            <TextInput
              id="username"
              name="username"
              label="Ваш ник"
              placeholder="Ваш ник"
              autoComplete="username"
              required
              error={Boolean(authError)}
              disabled={isSubmitting}
              {...form.getInputProps("username")}
            />
            <PasswordInput
              id="password"
              name="password"
              label="Пароль"
              placeholder="Пароль"
              autoComplete="current-password"
              required
              error={Boolean(authError)}
              disabled={isSubmitting}
              {...form.getInputProps("password")}
            />
            {authError && (
              <Alert color="red" variant="light" role="alert">
                {authError}
              </Alert>
            )}
            <Button type="submit" fullWidth mt="sm" loading={isSubmitting}>
              Войти
            </Button>
          </Stack>
        </form>
        <Text ta="center" mt="md" size="sm">
          {"Нет аккаунта? "}
          <Anchor component={Link} to="/signup">
            Регистрация
          </Anchor>
        </Text>
      </Paper>
    </Container>
  );
};

export default LoginPage;
