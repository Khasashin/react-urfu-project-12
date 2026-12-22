import App from "./App.jsx";

const init = async (socket) => {
  socket.on("newMessage", () => {});

  return <App />;
};

export default init;
