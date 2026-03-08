import {
  AbsoluteFill,
  Img,
  staticFile,
  spring,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
} from "remotion";

export const MyComposition = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Entrance animation for text
  const textScale = spring({
    frame,
    fps,
    config: { damping: 12 },
  });

  const text = "Hola Naza ^^".split("");
  const colors = [
    "#e53e3e", "#3182ce", "#ecc94b", "#ed64a6", "transparent",
    "#38a169", "#d69e2e", "#805ad5", "#e53e3e", "transparent",
    "#ecc94b", "#3182ce"
  ];

  const flowers = Array.from({ length: 10 }, (_, i) => i + 1);

  // Leaf animation variables
  const leafStartFrame = 40;
  const leafEndFrame = 130;
  const leafX = interpolate(frame, [leafStartFrame, leafEndFrame], [-200, width + 200], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Sine wave for leaf Y position
  const leafY = height / 2 + Math.sin(frame / 6) * 150;
  // Rotation for leaf tumbling
  const leafRotation = frame * 6;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#fefefe",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          fontFamily: "CoralPixels",
          fontSize: 100,
          transform: `scale(${textScale})`,
          marginBottom: 160,
          display: "flex",
          flexDirection: "row",
        }}
      >
        {text.map((char, i) => {
          // Individual letter spring for a playful entrance
          const letterSpring = spring({
            frame: frame - i * 3,
            fps,
            config: { damping: 10 },
          });
          const letterY = interpolate(letterSpring, [0, 1], [50, 0]);

          return (
            <span
              key={i}
              style={{
                color: colors[i] || "#333",
                transform: `scale(${letterSpring}) translateY(${letterY}px)`,
                display: "inline-block",
                whiteSpace: "pre",
              }}
            >
              {char}
            </span>
          );
        })}
      </div>

      {/* The Leaf */}
      <Img
        src={staticFile("hoja_pixel_transparent.png")}
        style={{
          position: "absolute",
          width: 60,
          height: 60,
          left: leafX,
          top: leafY,
          transform: `rotate(${leafRotation}deg)`,
          objectFit: "contain",
          zIndex: 10,
        }}
      />

      {/* Flowers Array */}
      <div
        style={{
          position: "absolute",
          bottom: -10, // from start at the bottom
          display: "flex",
          flexDirection: "row",
          gap: 5, // closer to each other
          justifyContent: "center",
          width: "100%",
        }}
      >
        {flowers.map((f, i) => {
          // Staggered pop-up entrance
          const entrance = spring({
            frame: frame - i * 4 - 10,
            fps,
            config: { damping: 10 },
          });

          const yOffset = interpolate(entrance, [0, 1], [200, 0]);

          // Wind hit frame based on index (leaf moves left to right)
          const hitFrame = leafStartFrame + (i * 7);

          // Wind bend rotation
          const windRotation = interpolate(
            frame,
            [hitFrame, hitFrame + 15, hitFrame + 60],
            [0, 35, 0], // Bends right, then slowly recovers
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.quad), // A smooth recovery
            }
          );

          // Additional slight sine wind movement after the gust
          const ambientWind = frame > hitFrame + 60
            ? Math.sin((frame - (hitFrame + 60)) / 15 + i) * 3
            : 0;

          const totalRotation = windRotation + ambientWind;

          return (
            <Img
              key={f}
              src={staticFile(`flor_${f}.png`)}
              style={{
                width: 100,
                height: 100,
                objectFit: "contain",
                transformOrigin: "bottom center", // Bend from the stem
                transform: `scale(${entrance}) translateY(${yOffset}px) rotate(${totalRotation}deg)`,
              }}
            />
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
