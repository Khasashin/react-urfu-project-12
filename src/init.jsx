import { QueryClient } from "@tanstack/react-query";
import App from "./components/App.jsx";

const init = async (socket) => {
  const queryClient = new QueryClient();

  socket.on("newMessage", () => {});

  return <App queryClient={queryClient} />;
};

export default init;
