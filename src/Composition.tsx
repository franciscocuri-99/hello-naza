import { AbsoluteFill } from "remotion";

export const MyComposition = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "white",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          fontFamily: "CoralPixels",
          fontSize: 100,
          color: "black",
        }}
      >
        Hola Naza ^^
      </div>
    </AbsoluteFill>
  );
};
