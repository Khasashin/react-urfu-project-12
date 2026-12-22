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
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { HttpError, request } from "../api/client.js";
import { useAuthStore } from "../store/StoreProvider.jsx";

const SignupPage = () => {
  const { t } = useTranslation();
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
          return t("validation.required");
        }
        if (trimmed.length < 3 || trimmed.length > 20) {
          return t("validation.range");
        }
        return null;
      },
      password: (value) => {
        if (!value) {
          return t("validation.required");
        }
        if (value.length < 6) {
          return t("validation.minLength");
        }
        return null;
      },
      confirmPassword: (value, values) => {
        if (!value) {
          return t("validation.required");
        }
        if (value !== values.password) {
          return t("validation.passwordMatch");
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
        setSignupError(t("signup.userExists"));
      } else {
        setSignupError(t("errors.network"));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container size="xs" py="xl">
      <Paper withBorder shadow="sm" p="xl" radius="md">
        <Title order={2} ta="center" mb="lg">
          {t("signup.title")}
        </Title>
        <form onSubmit={form.onSubmit(handleSubmit)} noValidate>
          <Stack>
            <TextInput
              id="username"
              name="username"
              label={t("signup.username")}
              placeholder={t("signup.usernamePlaceholder")}
              autoComplete="username"
              disabled={isSubmitting}
              {...form.getInputProps("username")}
            />
            <PasswordInput
              id="password"
              name="password"
              label={t("signup.password")}
              placeholder={t("signup.passwordPlaceholder")}
              autoComplete="new-password"
              disabled={isSubmitting}
              {...form.getInputProps("password")}
            />
            <PasswordInput
              id="confirmPassword"
              name="confirmPassword"
              label={t("signup.confirmPassword")}
              placeholder={t("signup.confirmPasswordPlaceholder")}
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
              {t("signup.submit")}
            </Button>
          </Stack>
        </form>
      </Paper>
    </Container>
  );
};

export default SignupPage;
