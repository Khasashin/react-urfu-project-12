import { Anchor, Container, Group, Paper } from "@mantine/core";
import { Link } from "react-router-dom";

const Layout = ({ children }) => (
  <>
    <Paper shadow="xs" radius={0} withBorder>
      <Container size="lg" py="sm">
        <Group justify="space-between">
          <Anchor component={Link} to="/" fw={700} fz="lg" c="dark" underline="never">
            Hexlet Chat
          </Anchor>
        </Group>
      </Container>
    </Paper>
    {children}
  </>
);

export default Layout;
