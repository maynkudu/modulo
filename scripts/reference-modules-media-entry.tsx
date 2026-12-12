import { createRoot } from "react-dom/client";
import { ReferenceModuleCapture } from "./reference-modules-media";

const root = document.getElementById("root");
const name = new URLSearchParams(location.search).get("component");
if (!root || !name) throw new Error("Select a reference module for media capture.");
createRoot(root).render(<ReferenceModuleCapture name={name} />);
