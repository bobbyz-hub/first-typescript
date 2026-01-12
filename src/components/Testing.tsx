/*import React from "react";*/

type TestProps = {
  name: string;
  age: number;
  isActive: boolean;
  hobbies: string[];
  country: string
};

export default function Testing({ name, age, isActive, hobbies, country }: TestProps) {
  return (
    <>
      <p>how far? {name}</p>
      <p>your age is {age}</p>
      <p>Status: {isActive ? "Active" : "inactive"} </p>
      <p>your hobbies are {hobbies.join(",")}</p>
      <p>your country is {country}</p>
    </>
  );
}
