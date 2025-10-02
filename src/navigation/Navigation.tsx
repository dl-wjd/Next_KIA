import { useState } from "react";
import Tab from "../components/tab/Tab";

const Navigation = () => {
  const [isLeft, setIsLeft] = useState<boolean>(false);

  const click = (isLeft: boolean) => {
    setIsLeft((prev) => isLeft);
  };
  return <nav style={{ display: "flex" }}>0</nav>;
};

export default Navigation;
