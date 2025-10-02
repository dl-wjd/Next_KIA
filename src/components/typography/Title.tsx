import { COLOR, FullColor } from "@/src/types/colors";
import { HeaderLevel, TYPOGRAPHY_HEADER } from "@/src/types/typography";
import { CSSProperties } from "react";

type TitleProps = {
  contents?: string;
  level: HeaderLevel;
  color: FullColor;
};
const Title = ({ contents = "", level, color }: TitleProps) => {
  const titleStyle: CSSProperties = {
    ...TYPOGRAPHY_HEADER[level],
    color: COLOR[color],
  };
  return <div style={titleStyle}>{contents}</div>;
};

export default Title;
