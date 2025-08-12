import React from "react";
import Chat from "./components/Chat";

const App: React.FC = () => {
  return (
    <div style={{ display: "flex", justifyContent: "center", padding: 24 }}>
      <Chat />
    </div>
  );
};

export default App;
