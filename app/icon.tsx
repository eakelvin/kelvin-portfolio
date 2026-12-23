import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default async function Icon() {
  const image = await readFile(
    join(process.cwd(), "assets/images/kelvinAkaba-technicalFounder.png"),
  );
  const src = `data:image/png;base64,${image.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "transparent",
        }}
      >
        <img
          src={src}
          width={64}
          height={64}
          style={{
            width: 64,
            height: 64,
            borderRadius: 999,
            objectFit: "cover",
            objectPosition: "50% 18%",
          }}
        />
      </div>
    ),
    {
      ...size,
    },
  );
}
