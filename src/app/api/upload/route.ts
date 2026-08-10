import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ message: "No file provided" }, { status: 400 });
    }

    return NextResponse.json({
      message: "Upload successful",
      fileName: file.name,
    });
  } catch (error) {
    console.error("Upload failed", error);
    return NextResponse.json({ message: "Upload failed" }, { status: 500 });
  }
}
