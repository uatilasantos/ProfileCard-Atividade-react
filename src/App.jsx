import React from "react";
import ProfileCard from "./ProfileCard";

function App() {
  return (
    <div>
      <h1>Cards de Perfil</h1>
      <ProfileCard name="Ana" age={21} isStudent={true} />
      <ProfileCard name="João" age={45} isStudent={false} />
      <ProfileCard name="Luiz" age={23} isStudent={true} />
      <ProfileCard name="Januário" age={63} isStudent={false} />
    </div>
  );
}

export default App;
