"use client";

import { PondPortfolio } from "@/registry/pond/PondPortfolio";
import { siteUrl } from "@/lib/site";

export function PondDemo() {
  return <div onLoadCapture={event => {
    const frameDocument = event.target instanceof HTMLIFrameElement ? event.target.contentDocument : null;
    if (!frameDocument) return;
    const style = frameDocument.createElement("style");
    style.textContent = '*{-webkit-user-select:none;user-select:none}input,textarea,[contenteditable]:not([contenteditable="false"]),[contenteditable]:not([contenteditable="false"]) *{-webkit-user-select:text;user-select:text}';
    frameDocument.head.append(style);
  }}><PondPortfolio siteUrl={siteUrl} /></div>;
}
