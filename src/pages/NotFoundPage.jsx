import { Anchor, Container, Stack, Text, Title } from "@mantine/core";
import { Link } from "react-router-dom";

const NotFoundPage = () => (
  <Container size="sm" py="xl">
    <Stack align="center" gap="sm">
      <Title order={1}>404</Title>
      <Text>Страница не найдена</Text>
      <Text>
        Но вы можете перейти{" "}
        <Anchor component={Link} to="/">
          на главную страницу
        </Anchor>
      </Text>
    </Stack>
  </Container>
);

export default NotFoundPage;
