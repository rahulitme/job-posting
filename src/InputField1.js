import React from "react";
import InputField from "./components/InputField"; // ✅ Correct import at the top

export default function InputField1() {
  return (
    <>
      <InputField label="Username" placeholder="Enter your name" />
      <InputField label="Password" type="password" placeholder="Enter your password" />
    </>
  );
}
