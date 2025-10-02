import { COLOR } from "../../types/colors";

type TabProps = {
  isActive: "active" | "inActive";
  tabContents: "진행대기" | "완료";
  count: number;
};
const Tab = ({ isActive, tabContents, count }: TabProps) => {
  return (
    <div
      style={{
        padding: "10px 40px",
        textAlign: "center",
        flex: "1",
        borderBottom: `2px solid${isActive ? COLOR.Black : "transparents"}`,
        color: isActive ? COLOR.Black : COLOR.CoolGrey40,
      }}
    >
      {tabContents} {count}
    </div>
  );
};

export default Tab;
