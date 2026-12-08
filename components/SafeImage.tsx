"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

/** next/image that disappears quietly if the file is missing. Use inside a relatively-positioned box. */
export default function SafeImage(props: ImageProps) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  // eslint-disable-next-line jsx-a11y/alt-text -- alt is passed through props
  return <Image {...props} onError={() => setFailed(true)} />;
}
