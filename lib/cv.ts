import fs from "fs";
import path from "path";

/** Drop the CV at public/cv/Raisa-Tabassum-Kabir-CV.pdf and the download buttons appear automatically. */
export const CV_URL = "/cv/Raisa-Tabassum-Kabir-CV.pdf";

export function hasCv() {
  return fs.existsSync(path.join(process.cwd(), "public", CV_URL));
}
