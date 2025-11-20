import { db } from "@/configs/db";
import { usersTable, WireframeToCodeTable } from "@/configs/schema";
import { desc, eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";
import { uploadImageToSupabase } from "@/lib/uploadToSupabase";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();

    const file = formData.get("file") as File;
    const uid = formData.get("uid") as string;
    const description = formData.get("description") as string;
    const model = formData.get("model") as string;
    const email = formData.get("email") as string;

    if (!file || !file.type.startsWith("image/")) {
      return NextResponse.json({ error: "Invalid image" }, { status: 400 });
    }

    const imageUrl = await uploadImageToSupabase(file , uid);
    console.log(imageUrl)

    // Check credits
    const [userRecord] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email));

    // if (!userRecord || userRecord.credits === null || userRecord.credits <= 0) {
    //   return NextResponse.json({ error: "Not enough credits" }, { status: 403 });
    // }

    // Save to DB
    const inserted = await db
      .insert(WireframeToCodeTable)
      .values({
        uid,
        description,
        imageUrl,
        model,
        createdBy: email,
      })
      .returning({ id: WireframeToCodeTable.id });

    // Update credits
    // await db
    //   .update(usersTable)
    //   .set({ credits: userRecord.credits - 1 })
    //   .where(eq(usersTable.email, email));

    return NextResponse.json(inserted[0]);
  } catch (error) {
    console.error("Upload Error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}


export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const uid = searchParams.get("uid");
  const email = searchParams.get("email");

  if (uid) {
    const result = await db
      .select()
      .from(WireframeToCodeTable)
      .where(eq(WireframeToCodeTable.uid, uid));
    return NextResponse.json(result[0]);
  } else if (email) {
    const result = await db
      .select()
      .from(WireframeToCodeTable)
      .where(eq(WireframeToCodeTable.createdBy, email))
      .orderBy(desc(WireframeToCodeTable.id));
    return NextResponse.json(result);
  }

  return NextResponse.json({ error: "No Record Found" });
}

export async function PUT(req: NextRequest) {
  const { uid, codeResp } = await req.json();

  const result = await db
    .update(WireframeToCodeTable)
    .set({ code: codeResp })
    .where(eq(WireframeToCodeTable.uid, uid))
    .returning({ uid: WireframeToCodeTable.uid });

  return NextResponse.json(result);
}
