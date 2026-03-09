import {
  AbsoluteFill,
  Img,
  staticFile,
  spring,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  interpolateColors,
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

  const textOrig = "Hola Naza ^^".split("");
  const textNew = "¿Cómo estuvo tu día?".split("");
  const textMiss = "te extrañé un poco hoy...".split("");
  const textNight = "Buenas noches".split(""); // Icon added later
  const colors = [
    "#e53e3e", "#3182ce", "#ecc94b", "#ed64a6", "transparent",
    "#38a169", "#d69e2e", "#805ad5", "#e53e3e", "transparent",
    "#ecc94b", "#3182ce"
  ];
  // Bright pastel colors for night text
  const brightColors = [
    "#fca5a5", "#93c5fd", "#fde047", "#f9a8d4", "#86efac",
    "#fcd34d", "#c4b5fd", "#fca5a5", "#fde047", "#93c5fd"
  ];

  // Transitions after 15s (frame 450)
  const bgColor = interpolateColors(frame, [450, 650], ["#fefefe", "#0b1021"]);
  const text1Opacity = interpolate(frame, [430, 460], [1, 0], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const text2Opacity = interpolate(frame, [650, 680, 830, 860], [0, 1, 1, 0], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const text3Opacity = interpolate(frame, [860, 890, 1070, 1100], [0, 1, 1, 0], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const text4Opacity = interpolate(frame, [1190, 1240], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  // Moon Glow for text 4
  const moonGlow = interpolate(frame, [1190, 1290], [0, 25], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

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
        backgroundColor: bgColor,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Moon */}
      {frame > 650 && (
        <Img
          src={staticFile("luna.png")}
          style={{
            position: "absolute",
            width: 250,
            height: 250,
            top: interpolate(frame, [650, 950], [150, 50], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            left: "50%",
            transform: "translateX(-50%)",
            opacity: interpolate(frame, [650, 850], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            zIndex: 0,
            objectFit: "contain",
            filter: `drop-shadow(0 0 ${interpolate(frame, [650, 950], [0, 40], { extrapolateRight: "clamp" })}px rgba(255, 255, 255, 0.4))`,
          }}
        />
      )}

      <div
        style={{
          position: "absolute",
          top: 180,
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/* Old Text */}
        <div
          style={{
            position: "absolute",
            fontFamily: "CoralPixels",
            fontSize: 100,
            transform: `scale(${textScale})`,
            opacity: text1Opacity,
            display: "flex",
            flexDirection: "row",
            whiteSpace: "nowrap",
          }}
        >
          {textOrig.map((char, i) => {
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
                  color: colors[i % 12] || "#333",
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

        {/* New Text 1 */}
        {frame > 640 && frame < 870 && (
          <div
            style={{
              position: "absolute",
              fontFamily: '"Comic Sans MS", "Comic Sans", cursive',
              fontWeight: "bold",
              fontSize: 60,
              opacity: text2Opacity,
              display: "flex",
              flexDirection: "row",
              whiteSpace: "nowrap",
            }}
          >
            {textNew.map((char, i) => {
              const letterSpring = spring({
                frame: frame - 650 - i * 2,
                fps,
                config: { damping: 12 },
              });
              const letterY = interpolate(letterSpring, [0, 1], [30, 0]);
              return (
                <span
                  key={i}
                  style={{
                    color: brightColors[i % brightColors.length],
                    transform: `scale(${letterSpring}) translateY(${letterY}px)`,
                    display: "inline-block",
                    whiteSpace: "pre",
                    WebkitTextStroke: "2px #1e1e1e", // High contrast stroke
                    textShadow: "1px 1px 6px rgba(0,0,0,0.8)"
                  }}
                >
                  {char}
                </span>
              );
            })}
          </div>
        )}

        {/* New Text 2 */}
        {frame > 850 && frame < 1110 && (
          <div
            style={{
              position: "absolute",
              fontFamily: "system-ui, sans-serif",
              fontWeight: "bold",
              fontSize: 50,
              opacity: text3Opacity,
              display: "flex",
              flexDirection: "row",
              whiteSpace: "nowrap",
              color: "#e2e8f0",
            }}
          >
            {textMiss.map((char, i) => {
              const letterY = interpolate(text3Opacity, [0, 1], [10, 0]);
              return (
                <span
                  key={i}
                  style={{
                    transform: `translateY(${letterY}px)`,
                    display: "inline-block",
                    whiteSpace: "pre",
                    textShadow: "1px 1px 4px rgba(0,0,0,0.8)"
                  }}
                >
                  {char}
                </span>
              );
            })}
          </div>
        )}

        {/* New Text 3 (Buenas Noches + Heart) */}
        {frame > 1170 && (
          <div
            style={{
              position: "absolute",
              fontFamily: '"SourceSans3", system-ui, sans-serif',
              fontWeight: 400,
              fontStyle: "italic",
              fontSize: 80,
              opacity: text4Opacity,
              display: "flex",
              flexDirection: "row",
              whiteSpace: "nowrap",
              alignItems: "center"
            }}
          >
            {textNight.map((char, i) => {
              const letterSpring = spring({
                frame: frame - 1210 - i * 4,
                fps,
                config: { damping: 10 },
              });
              const letterY = interpolate(letterSpring, [0, 1], [40, 0]);
              return (
                <span
                  key={i}
                  style={{
                    background: "linear-gradient(135deg, #7c3aed, #a855f7, #c084fc)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    filter: `drop-shadow(0 0 ${moonGlow}px #7c3aed)`,
                    transform: `scale(${letterSpring}) translateY(${letterY}px)`,
                    display: "inline-block",
                    whiteSpace: "pre",
                  }}
                >
                  {char}
                </span>
              );
            })}

            {/* Custom Heart added right after text */}
            {(() => {
              const heartSpring = spring({
                // Bounce right after the last letter
                frame: frame - 1210 - (textNight.length * 4) - 10,
                fps,
                config: { damping: 10 },
              });
              return (
                <Img
                  src={staticFile(`corazon_brillo.png`)}
                  style={{
                    width: 60,
                    height: 60,
                    marginLeft: 15, // Space after the 's' in 'noches'
                    objectFit: "contain",
                    transform: `scale(${heartSpring})`,
                  }}
                />
              )
            })()}
          </div>
        )}
      </div>

      {/* Fairies & Sparkles (Wait ~4s after Buenas Noches text) */}
      {frame > 1330 && (
        <div style={{ position: "absolute", width: "100%", height: "100%", overflow: "hidden", pointerEvents: "none" }}>

          {/* Sparkles Behind (zIndex 10) */}
          {[
            { s: "1a" }, { s: "1b" }, { s: "2" }, { s: "1c" }, { s: "1d" }, { s: "2" },
            { s: "1a" }, { s: "1c" }, { s: "1d" }, { s: "2" }
          ].map((item, i) => {
            const sparkleEntrance = spring({ frame: frame - 1350 - i * 15, fps, config: { damping: 12 } });
            // Slower, smoother movement
            const sX = (width / 8) * i + 80 + Math.sin(frame / 60 + i) * 60;
            const sY = height / 2 + Math.cos(frame / 45 + i) * 120 + (i % 2 === 0 ? -100 : 100);
            const sRotate = frame + i * 45;
            const fireflyGlow = Math.max(0, Math.sin(frame / 10 + i)) * 12; // Pulsating logic
            return (
              <Img
                key={`sparkle-${i}`}
                src={staticFile(`sparkle_${item.s}.png`)}
                style={{
                  position: "absolute",
                  width: 25, // Smaller sparkles
                  height: 25,
                  objectFit: "contain",
                  left: sX,
                  top: sY,
                  transform: `scale(${sparkleEntrance * (0.5 + (i % 3) * 0.2)}) rotate(${sRotate}deg)`,
                  opacity: sparkleEntrance * 0.8,
                  zIndex: 10,
                  filter: `drop-shadow(0 0 ${fireflyGlow}px rgba(255, 255, 255, 0.9))`
                }}
              />
            );
          })}

          {/* Fairies in Front (zIndex 20) */}
          {[1, 2, 3, 4, 1, 2, 3, 4].map((f, i) => {
            const fairyEntrance = spring({ frame: frame - 1350 - i * 20, fps, config: { damping: 14 } });
            // Slower, smoother movement for fairies
            const fairyX = Math.sin((frame + i * 300) / 100) * 150 + (width / 8) * (i + 1);
            const fairyY = Math.cos((frame + i * 200) / 80) * 80 + height / 3 + (i % 2 === 0 ? 80 : -80);
            const fireflyGlow = Math.max(0, Math.sin(frame / 12 + i * 3)) * 15; // Pulsating logic for fairies
            return (
              <Img
                key={`hada-${i}`}
                src={staticFile(`hada_${f}.png`)}
                style={{
                  position: "absolute",
                  width: 55, // Smaller fairies
                  height: 55,
                  objectFit: "contain",
                  left: fairyX,
                  top: fairyY,
                  transform: `scale(${fairyEntrance})`,
                  opacity: fairyEntrance,
                  zIndex: 20,
                  filter: `drop-shadow(0 0 ${fireflyGlow}px rgba(255, 255, 255, 0.9))`
                }}
              />
            );
          })}

        </div>
      )}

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

          // Wither animation after frame 450
          const witherFrame = 450 + i * 8; // stagger
          const witherProgress = interpolate(frame, [witherFrame, witherFrame + 150], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.inOut(Easing.ease),
          });

          const witherScaleY = interpolate(witherProgress, [0, 1], [1, 0.4]);
          const witherScaleX = interpolate(witherProgress, [0, 1], [1, 0.8]);
          const witherRot = interpolate(witherProgress, [0, 1], [0, 75]); // droop fully
          const witherBrightness = interpolate(witherProgress, [0, 1], [1, 0.35]);

          // Evaporate animation
          const evaporateFrame = witherFrame + 100; // starts well into wither
          const evaporateOpacity = interpolate(frame, [evaporateFrame, evaporateFrame + 100], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <Img
              key={f}
              src={staticFile(`flor_${f}.png`)}
              style={{
                width: 100,
                height: 100,
                objectFit: "contain",
                transformOrigin: "bottom center",
                filter: `brightness(${witherBrightness})`,
                opacity: evaporateOpacity,
                transform: `scale(${entrance}) scale(${witherScaleX}, ${witherScaleY}) translateY(${yOffset}px) rotate(${totalRotation + witherRot}deg)`,
              }}
            />
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
