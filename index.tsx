import { pdf } from "@react-pdf/renderer";
import { ResumePDF } from "./resume.tsx";
import { data } from "./data.ts";
import fs from "fs/promises";

async function generate(name: string) {
  const instance = pdf(<ResumePDF data={data} />);

  const buff = await instance.toBuffer();
  fs.writeFile(`./${name}_resume.pdf`, buff);
  // write to file directly
}
generate(data.personalInfo.fullName || "");
