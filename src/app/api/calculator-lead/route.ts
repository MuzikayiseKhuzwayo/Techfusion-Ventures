import { google } from "googleapis";
import { NextResponse } from "next/server";
import { sendCalculatorBreakdownEmails } from "@/lib/email";

const DISPATCH_TIMEOUT_MS = 2500;

function raceWithTimeout<T>(promise: Promise<T>, fallback: T): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((resolve) => setTimeout(() => resolve(fallback), DISPATCH_TIMEOUT_MS)),
  ]);
}

async function appendCalculatorLeadRow(row: string[]): Promise<boolean> {
  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  const sheetId = process.env.GOOGLE_SHEET_ID;
  if (!clientEmail || !privateKey || !sheetId) return false;

  const auth = new google.auth.GoogleAuth({
    credentials: { client_email: clientEmail, private_key: privateKey },
    scopes: [
      "https://www.googleapis.com/auth/drive",
      "https://www.googleapis.com/auth/drive.file",
      "https://www.googleapis.com/auth/spreadsheets",
    ],
  });

  const sheets = google.sheets({ version: "v4", auth });
  await sheets.spreadsheets.values.append({
    spreadsheetId: sheetId,
    range: "Techfusion-Ventures-Leads!A1:E1",
    valueInputOption: "USER_ENTERED",
    requestBody: { values: [row] },
  });
  return true;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const organization = typeof body.organization === "string" ? body.organization.trim() : "";
    const presetLabel =
      typeof body.presetLabel === "string" ? body.presetLabel.trim() : "Enterprise Automation";
    const currency = typeof body.currency === "string" ? body.currency.trim() : "ZAR";
    const scenario = typeof body.scenario === "string" ? body.scenario.trim() : "conservative";
    const summaryText = typeof body.summaryText === "string" ? body.summaryText.trim() : "";
    const bookingUrl = typeof body.bookingUrl === "string" ? body.bookingUrl.trim() : "";
    const blueprintSteps = Array.isArray(body.blueprintSteps)
      ? body.blueprintSteps.filter((step: unknown): step is string => typeof step === "string").slice(0, 6)
      : [];

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { status: "error", message: "Please enter a valid work email address." },
        { status: 400 }
      );
    }

    const sheetRow = [
      new Date().toISOString(),
      name || "Calculator Visitor",
      email,
      `ROI Calculator (${presetLabel} | ${currency} | ${scenario})`,
      organization ? `[${organization}] ${summaryText}` : summaryText,
    ];

    const [sheetAppended, emailResult] = await Promise.all([
      raceWithTimeout(
        appendCalculatorLeadRow(sheetRow).catch((err) => {
          console.warn("Calculator lead sheet append failed:", err);
          return false;
        }),
        false
      ),
      raceWithTimeout(
        sendCalculatorBreakdownEmails({
          email,
          name: name || undefined,
          organization: organization || undefined,
          presetLabel,
          currency,
          scenario,
          summaryText,
          blueprintSteps,
          bookingUrl,
        }).catch((err) => {
          console.warn("Calculator breakdown email dispatch failed:", err);
          return { userEmailSent: false, adminEmailSent: false };
        }),
        { userEmailSent: false, adminEmailSent: false }
      ),
    ]);

    return NextResponse.json({
      status: "success",
      sheetAppended,
      emailSent: emailResult.userEmailSent,
      message: "Your custom ROI breakdown and sample architecture blueprint are ready.",
    });
  } catch (error) {
    console.error("Calculator lead API error:", error);
    return NextResponse.json(
      { status: "error", message: "We could not process your request right now. Please try again." },
      { status: 500 }
    );
  }
}
