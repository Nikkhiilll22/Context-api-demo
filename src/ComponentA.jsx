import React, { useContext } from "react";
import { MyContext } from "./MyContext";

function ComponentA() {
  const { value, setValue } = useContext(MyContext);

  return (
    <div className="p-4 border rounded w-80">
      <h2 className="text-lg font-semibold mb-2">Component A</h2>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Type something..."
        className="border p-2 w-full rounded"
      />
    </div>
  );
}

export default ComponentA;
