import React, { useContext } from "react";
import { MyContext } from "./MyContext";

function ComponentB() {
  const { value } = useContext(MyContext);

  return (
    <div className="p-4 border rounded w-80 bg-gray-100">
      <h2 className="text-lg font-semibold mb-2">Component B</h2>
      <p>
        <strong>Value from Component A:</strong> {value || "No input yet"}
      </p>
    </div>
  );
}

export default ComponentB;
