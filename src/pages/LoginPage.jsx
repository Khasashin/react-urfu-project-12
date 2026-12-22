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
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import { HttpError, request } from "../api/client.js";
import { useAuthStore } from "../store/StoreProvider.jsx";

const LoginPage = () => {
  const { t } = useTranslation();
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
        setAuthError(t("login.invalidCredentials"));
      } else {
        setAuthError(t("errors.network"));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container size="xs" py="xl">
      <Paper withBorder shadow="sm" p="xl" radius="md">
        <Title order={2} ta="center" mb="lg">
          {t("login.title")}
        </Title>
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack>
            <TextInput
              id="username"
              name="username"
              label={t("login.username")}
              placeholder={t("login.username")}
              autoComplete="username"
              required
              withAsterisk={false}
              error={Boolean(authError)}
              disabled={isSubmitting}
              {...form.getInputProps("username")}
            />
            <PasswordInput
              id="password"
              name="password"
              label={t("login.password")}
              placeholder={t("login.password")}
              autoComplete="current-password"
              required
              withAsterisk={false}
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
              {t("login.submit")}
            </Button>
          </Stack>
        </form>
        <Text ta="center" mt="md" size="sm">
          {`${t("login.noAccount")} `}
          <Anchor component={Link} to="/signup">
            {t("login.signupLink")}
          </Anchor>
        </Text>
      </Paper>
    </Container>
  );
};

export default LoginPage;
