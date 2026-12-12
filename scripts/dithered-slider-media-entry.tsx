import { createRoot } from "react-dom/client";
import { DitheredSliderCapture } from "./dithered-slider-media";

const root = document.getElementById("root");
if (!root) throw new Error("Dithered slider capture root is missing.");
createRoot(root).render(<DitheredSliderCapture />);
