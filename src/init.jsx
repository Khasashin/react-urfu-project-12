import { QueryClient } from "@tanstack/react-query";
import App from "./components/App.jsx";

const init = async (socket) => {
  const queryClient = new QueryClient();

  socket.on("newMessage", (message) => {
    queryClient.setQueryData(["messages"], (old = []) => {
      if (old.some((item) => item.id === message.id)) {
        return old;
      }
      return [...old, message];
    });
  });

  return <App queryClient={queryClient} />;
};

export default init;
