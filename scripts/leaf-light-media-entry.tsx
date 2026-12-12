import { createRoot } from "react-dom/client";
import { LeafLightCapture } from "./leaf-light-media";

const root = document.getElementById("root");
if (!root) throw new Error("Leaf light capture root is missing.");
createRoot(root).render(<LeafLightCapture />);
