"use client";

import { Cloudcoil } from "@/registry/cloudcoil/Cloudcoil";

export function CloudcoilDemo({ embedded = false }: { embedded?: boolean }) {
  return <Cloudcoil embedded={embedded} />;
}
