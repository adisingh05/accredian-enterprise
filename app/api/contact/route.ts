import { NextRequest, NextResponse } from "next/server";
import { validateLeadForm, isLeadFormValid } from "@/lib/validators";
import type { ApiResponse, LeadFormData } from "@/types";

// In-memory store for the assignment's scope. Swap for a database
// (e.g. Postgres via Prisma, or a CRM webhook) in a production build.
const leadSubmissions: (LeadFormData & { submittedAt: string })[] = [];

export async function POST(request: NextRequest) {
  let body: Partial<LeadFormData>;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json<ApiResponse>(
      { success: false, message: "Invalid request body." },
      { status: 400 }
    );
  }

  const formData: LeadFormData = {
    name: body.name ?? "",
    workEmail: body.workEmail ?? "",
    company: body.company ?? "",
    phone: body.phone ?? "",
    message: body.message ?? "",
  };

  const errors = validateLeadForm(formData);

  if (!isLeadFormValid(errors)) {
    return NextResponse.json<ApiResponse>(
      { success: false, message: "Please fix the highlighted fields.", data: errors },
      { status: 422 }
    );
  }

  leadSubmissions.push({ ...formData, submittedAt: new Date().toISOString() });

  return NextResponse.json<ApiResponse>(
    {
      success: true,
      message: "Thanks! Our team will reach out within one business day.",
    },
    { status: 201 }
  );
}

export async function GET() {
  return NextResponse.json<ApiResponse>({
    success: true,
    message: `${leadSubmissions.length} lead(s) captured this session.`,
    data: leadSubmissions,
  });
}
