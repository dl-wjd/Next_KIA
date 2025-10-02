type TypoGraphyLevel = 1 | 2 | 3 | 4 | 5;
export type HeaderLevel = `H${Extract<TypoGraphyLevel, 1 | 2 | 3>}`;
export type BodyLevel = `B${TypoGraphyLevel}`;

export type TyopGraphyScale = 11 | 12 | 13 | 14 | 16 | 18 | 20 | 28;
type HeaderFontSize = Extract<TyopGraphyScale, 18 | 20 | 28>;
type BodyFontSize = Exclude<TyopGraphyScale, HeaderFontSize>;

type TypoGraphLineHeight = 144 | 150 | 156 | 164 | 168;
type HeaderLineHeight = Extract<TypoGraphLineHeight, 144 | 150 | 156>;
type BodyLineHeight = Exclude<TypoGraphLineHeight, HeaderLineHeight>;

type LetterSpacing = -3;

type TyopGraphyHeading = {
  fontSize: `${HeaderFontSize}px`;
  letterSpacing: LetterSpacing;
  lineheight: `${TypoGraphLineHeight}%`;
};

// H
export const TYPOGRAPHY_HEADER: Record<HeaderLevel, TyopGraphyHeading> = {
  H1: { fontSize: "28px", letterSpacing: -3, lineheight: "144%" },
  H2: { fontSize: "20px", letterSpacing: -3, lineheight: "150%" },
  H3: { fontSize: "18px", letterSpacing: -3, lineheight: "156%" },
};

type TyopGraphyBody = {
  fontSize: `${BodyFontSize}px`;
  letterSpacing: LetterSpacing;
  lineheight: `${BodyLineHeight}%`;
};

export const TYPOGRAPHY_BODY: Record<BodyLevel, TyopGraphyBody> = {
  B1: { fontSize: "16px", letterSpacing: -3, lineheight: "164%" },
  B2: { fontSize: "14px", letterSpacing: -3, lineheight: "168%" },
  B3: { fontSize: "13px", letterSpacing: -3, lineheight: "168%" },
  B4: { fontSize: "12px", letterSpacing: -3, lineheight: "168%" },
  B5: { fontSize: "11px", letterSpacing: -3, lineheight: "168%" },
};
