import "./index.css";
import { Composition, staticFile } from "remotion";
import { MyComposition } from "./Composition";
import { loadFont } from "@remotion/fonts";

loadFont({
  family: "CoralPixels",
  url: staticFile("CoralPixels-Regular.ttf"),
});

loadFont({
  family: "SourceSans3",
  url: staticFile("source sans 3/SourceSans3-Italic.ttf"),
});

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MyComp"
        component={MyComposition}
        durationInFrames={1800}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
