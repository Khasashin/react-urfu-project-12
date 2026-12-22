import { Button, Container, Paper, PasswordInput, Stack, TextInput, Title } from "@mantine/core";
import { useForm } from "@mantine/form";

const LoginPage = () => {
  const form = useForm({
    initialValues: {
      username: "",
      password: "",
    },
  });

  return (
    <Container size="xs" py="xl">
      <Paper withBorder shadow="sm" p="xl" radius="md">
        <Title order={2} ta="center" mb="lg">
          Войти
        </Title>
        <form onSubmit={form.onSubmit(() => {})}>
          <Stack>
            <TextInput
              id="username"
              name="username"
              label="Ваш ник"
              placeholder="Ваш ник"
              autoComplete="username"
              required
              {...form.getInputProps("username")}
            />
            <PasswordInput
              id="password"
              name="password"
              label="Пароль"
              placeholder="Пароль"
              autoComplete="current-password"
              required
              {...form.getInputProps("password")}
            />
            <Button type="submit" fullWidth mt="sm">
              Войти
            </Button>
          </Stack>
        </form>
      </Paper>
    </Container>
  );
};

export default LoginPage;
