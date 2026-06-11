import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { NextResponse } from "next/server";

const resumeFilename = "Abhinandan-Tiwari-Resume.pdf";

export async function GET() {
  const file = await readFile(join(process.cwd(), "public", resumeFilename));

  return new NextResponse(file, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${resumeFilename}"`,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
