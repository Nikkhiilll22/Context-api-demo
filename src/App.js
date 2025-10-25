import React from "react";
import { MyProvider } from "./MyContext";
import ComponentA from "./ComponentA";
import ComponentB from "./ComponentB";

function App() {
  return (
    <MyProvider>
      <div className="flex flex-col items-center mt-10 space-y-6">
        <h1 className="text-2xl font-bold">Context API Example</h1>
        <ComponentA />
        <ComponentB />
      </div>
    </MyProvider>
  );
}

export default App;
