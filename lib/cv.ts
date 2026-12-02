import fs from "fs";
import path from "path";

/** Resume PDF served from public/resume/. The download buttons only render while the file exists. */
export const CV_URL = "/resume/Raisa-Tabassum-Kabir-Resume.pdf";

export function hasCv() {
  return fs.existsSync(path.join(process.cwd(), "public", CV_URL));
}
