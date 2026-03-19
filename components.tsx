import React, { type ReactNode } from "react";
import { Text, View, StyleSheet } from "@react-pdf/renderer";

const space = 8;

export type StackBaseProps = {
  children: ReactNode;
  gap?: number;
  align?: "flex-start" | "center" | "flex-end" | "stretch";
  p?: number;
  pl?: number;
  pr?: number;
  pt?: number;
  pb?: number;
  m?: number;
  ml?: number;
  mr?: number;
  mt?: number;
  mb?: number;

  justify?:
    | "flex-start"
    | "center"
    | "flex-end"
    | "space-between"
    | "space-around"
    | "space-evenly";
};

export const VStack: React.FC<StackBaseProps> = ({
  children,
  gap = 1,
  align,
  justify,
  mt,
  mb,
  ml,
  mr,
  pt,
  pb,
  pl,
  pr,
  m,
  p,
}) => (
  <View
    style={{
      display: "flex",
      flexDirection: "column",
      gap: gap * space,
      alignContent: align,
      justifyContent: justify,
      marginTop: mt ? mt * space : undefined,
      marginBottom: mb ? mb * space : undefined,
      marginLeft: ml ? ml * space : undefined,
      marginRight: mr ? mr * space : undefined,
      paddingTop: pt ? pt * space : undefined,
      paddingBottom: pb ? pb * space : undefined,
      paddingLeft: pl ? pl * space : undefined,
      paddingRight: pr ? pr * space : undefined,
      margin: m ? m * space : undefined,
      padding: p ? p * space : undefined,
    }}
  >
    {children}
  </View>
);

export const HStack: React.FC<StackBaseProps> = ({
  children,
  gap = 1,
  align = "center",
  justify = "flex-start",
  mt,
  mb,
  ml,
  mr,
  pt,
  pb,
  pl,
  pr,
  m,
  p,
}) => (
  <View
    style={{
      display: "flex",
      flexDirection: "row",
      alignItems: align,
      justifyContent: justify,
      gap: gap * space,
      marginTop: mt ? mt * space : undefined,
      marginBottom: mb ? mb * space : undefined,
      marginLeft: ml ? ml * space : undefined,
      marginRight: mr ? mr * space : undefined,
      paddingTop: pt ? pt * space : undefined,
      paddingBottom: pb ? pb * space : undefined,
      paddingLeft: pl ? pl * space : undefined,
      paddingRight: pr ? pr * space : undefined,
      margin: m ? m * space : undefined,
      padding: p ? p * space : undefined,
    }}
  >
    {children}
  </View>
);

export type GridProps = {
  children: ReactNode[];
  columns?: number;
  gap?: number;
};

export const Grid: React.FC<GridProps> = ({
  children,
  columns = 2,
  gap = 1,
}) => (
  <View
    style={{
      display: "flex",
      flexDirection: "row",
      flexWrap: "wrap",
      gap: gap * space,
    }}
  >
    {children.map((child, i) => (
      <View key={i} style={{ width: `${100 / columns}%` }}>
        {child}
      </View>
    ))}
  </View>
);

export const Space = (props: {
  s?: number;
  sl?: number;
  sr?: number;
  st?: number;
  sb?: number;
}) => (
  <View
    style={{
      height: space,
      paddingLeft: props.sl,
      paddingRight: props.sr,
      paddingTop: props.st,
      paddingBottom: props.sb,
    }}
  />
);

const textStyles = StyleSheet.create({
  heading: { fontSize: 20, fontWeight: 700 },
  subheading: { fontSize: 14, fontWeight: 600, marginBottom: 2 },
  body: { fontSize: 11 },
  bold: { fontWeight: 600, fontSize: 11 },
  small: { fontSize: 9 },
  boldSmall: { fontWeight: 600, fontSize: 9 },
});

export type TextLikeProps = {
  children: ReactNode;
};

export const Heading: React.FC<TextLikeProps> = ({ children }) => (
  <Text style={textStyles.heading}>{children}</Text>
);

export const Subheading: React.FC<TextLikeProps> = ({ children }) => (
  <Text style={textStyles.subheading}>{children}</Text>
);

export const Body: React.FC<TextLikeProps> = ({ children }) => (
  <Text style={textStyles.body}>{children}</Text>
);

export const Bold: React.FC<TextLikeProps> = ({ children }) => (
  <Text style={textStyles.bold}>{children}</Text>
);

export const Small: React.FC<TextLikeProps> = ({ children }) => (
  <Text style={textStyles.small}>{children}</Text>
);

export const BoldSmall: React.FC<TextLikeProps> = ({ children }) => (
  <Text style={textStyles.boldSmall}>{children}</Text>
);

// dividers

export const Divider: React.FC<{ thickness?: number }> = ({
  thickness = 1,
}) => {
  return (
    <View
      style={{
        width: "100%",
        height: thickness,
        backgroundColor: "#000",
      }}
    />
  );
};

export const VDivider: React.FC<{
  thickness?: number;
  height?: number | string;
}> = ({ thickness = 1, height = "100%" }) => {
  return (
    <View
      style={{
        width: thickness,
        height,
        backgroundColor: "#000",
      }}
    />
  );
};

const Chip = ({ children }: { children: ReactNode }) => (
  <View
    style={{
      backgroundColor: "#eee",
      padding: 4,
      borderRadius: 4,
      marginRight: 8,
    }}
  >
    <Text style={{ fontSize: 9, color: "#000" }}>{children}</Text>
  </View>
);
