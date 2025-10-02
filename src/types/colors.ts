type HexColor = `#${string}`;
export type PrimaryColor = "Black" | "White";
type SecondaryTone = "Green" | "Red";
type SecondaryIntensity = "Default" | "Dark" | "Light" | "Variant";
type SecondaryOptional = "bg" | "keybox" | "tag" | "normal";
export type SecondaryColor =
  `${SecondaryTone}${SecondaryIntensity}${SecondaryOptional}`;

type CoolGreyTone = "CoolGrey";
type CoolGreyIntensity =
  | "90"
  | "80"
  | "70"
  | "60"
  | "50"
  | "40"
  | "30"
  | "20"
  | "10"
  | "5";
export type CoolGreyColor = `${CoolGreyTone}${CoolGreyIntensity}`;
export type FullColor = PrimaryColor | SecondaryColor | CoolGreyColor;
export const COLOR: Partial<Record<FullColor, HexColor>> = {
  Black: "#05141F",
  White: "#FFFFFF",
  //Green

  GreenDefaultnormal: "#5D7D2B",
  GreenDarknormal: "#4C5B35",
  GreenVariantnormal: "#589000",
  GreenLightkeybox: "#DAEDBD",
  GreenLightbg: "#F5FDEB",
  // Red
  RedDefaultnormal: "#EA0029",
  RedDarknormal: "#7D4C55",
  RedLighttag: "#FEE9EC",
  RedLightbg: "#FFF5F6",
  //CoolGrey
  CoolGrey90: "#1E2C35",
  CoolGrey80: "#37434C",
  CoolGrey70: "#505B62",
  CoolGrey60: "#697279",
  CoolGrey50: "#82898F",
  CoolGrey40: "#9BA1A5",
  CoolGrey30: "#B4B9BC",
  CoolGrey20: "#CDD0D2",
  CoolGrey10: "#E6E7E9",
  CoolGrey5: "#F2F4F6",
};
