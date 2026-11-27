import { NextResponse } from "next/server";

type RouteContext = {
  params: Promise<{ username: string }>;
};

export async function GET(_request: Request, { params }: RouteContext) {
  const { username } = await params;
  if (!/^[A-Za-z0-9-]{1,39}$/.test(username)) {
    return NextResponse.json({ error: "Invalid GitHub username." }, { status: 400 });
  }

  try {
    const response = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
      {
        headers: { accept: "application/json" },
        next: { revalidate: 900 },
      },
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: `Contribution service returned HTTP ${response.status}.` },
        { status: 502 },
      );
    }

    const result: unknown = await response.json();
    if (
      typeof result !== "object" ||
      result === null ||
      !("contributions" in result) ||
      !Array.isArray(result.contributions)
    ) {
      return NextResponse.json(
        { error: "Contribution service returned data in an unexpected format." },
        { status: 502 },
      );
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("Could not load GitHub contributions:", error);
    return NextResponse.json(
      { error: "Contribution service is currently unavailable." },
      { status: 502 },
    );
  }
}
