import React from "react";
import Approutes from "../app.routes";
import { Authprovider } from "../features/auths/context/auth.context";
import { InterviewProvider } from "../features/inteview/inteview.context";
import "./App.css";

const App = () => {
  return (
    <Authprovider>
      <InterviewProvider>
        <Approutes />
      </InterviewProvider>
    </Authprovider>
  );
};

export default App;