import { Anchor, Button, Container, Group, Paper } from "@mantine/core";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import useAuthStore from "../store/useAuthStore.js";
import useUiStore from "../store/useUiStore.js";

const Layout = ({ children }) => {
  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);
  const setCurrentChannelId = useUiStore((state) => state.setCurrentChannelId);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setCurrentChannelId(null);
    queryClient.clear();
    navigate("/login", { replace: true });
  };

  return (
    <>
      <Paper shadow="xs" radius={0} withBorder>
        <Container size="lg" py="sm">
          <Group justify="space-between">
            <Anchor component={Link} to="/" fw={700} fz="lg" c="dark" underline="never">
              Hexlet Chat
            </Anchor>
            {token && (
              <Button variant="outline" size="xs" onClick={handleLogout}>
                Выйти
              </Button>
            )}
          </Group>
        </Container>
      </Paper>
      {children}
    </>
  );
};

export default Layout;
