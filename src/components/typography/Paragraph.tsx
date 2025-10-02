import { COLOR, FullColor } from "@/src/types/colors";
import { BodyLevel, TYPOGRAPHY_BODY } from "@/src/types/typography";
import { CSSProperties } from "react";

type ParagraphProps = {
  contents?: string;
  level: BodyLevel;
  color: FullColor;
};

const Paragraph = ({ contents = "", level, color }: ParagraphProps) => {
  const ParagraphStyle: CSSProperties = {
    ...TYPOGRAPHY_BODY[level],
    color: COLOR[color],
  };
  return <div style={ParagraphStyle}>{contents}</div>;
};

export default Paragraph;
