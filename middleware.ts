import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import type { SetAllCookies } from "@supabase/ssr/dist/module/types";

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request });
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return response;
  }

  const supabase = createServerClient(
    supabaseUrl,
    supabaseAnonKey,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet: Parameters<SetAllCookies>[0]) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        }
      }
    }
  );

  const {
    data: { user }
  } = await supabase.auth.getUser();

  const protectedPath =
    request.nextUrl.pathname.startsWith("/dashboard") ||
    request.nextUrl.pathname.startsWith("/professional-development-center") ||
    request.nextUrl.pathname.startsWith("/social-work-knowledge-center") ||
    request.nextUrl.pathname.startsWith("/clinical-assessment-center") ||
    request.nextUrl.pathname.startsWith("/diagnostic-reference-center") ||
    request.nextUrl.pathname.startsWith("/clinical-toolkit") ||
    request.nextUrl.pathname.startsWith("/my-library") ||
    request.nextUrl.pathname.startsWith("/state-resources") ||
    request.nextUrl.pathname.startsWith("/settings") ||
    request.nextUrl.pathname.startsWith("/lsw-exam-prep") ||
    request.nextUrl.pathname.startsWith("/soap-note") ||
    request.nextUrl.pathname.startsWith("/session-planner") ||
    request.nextUrl.pathname.startsWith("/social-history") ||
    request.nextUrl.pathname.startsWith("/iep-goals") ||
    request.nextUrl.pathname.startsWith("/fba") ||
    request.nextUrl.pathname.startsWith("/bip") ||
    request.nextUrl.pathname.startsWith("/evaluation-summary") ||
    request.nextUrl.pathname.startsWith("/resource-recommender") ||
    request.nextUrl.pathname.startsWith("/resource-batch-slicer") ||
    request.nextUrl.pathname.startsWith("/resources") ||
    request.nextUrl.pathname.startsWith("/intervention-engine") ||
    request.nextUrl.pathname.startsWith("/cst-thinking-assistant") ||
    request.nextUrl.pathname.startsWith("/present-levels-builder") ||
    request.nextUrl.pathname.startsWith("/meeting-prep") ||
    request.nextUrl.pathname.startsWith("/nj-timeline-wizard") ||
    request.nextUrl.pathname.startsWith("/eligibility-guide") ||
    request.nextUrl.pathname.startsWith("/accommodation-bank") ||
    request.nextUrl.pathname.startsWith("/goal-bank") ||
    request.nextUrl.pathname.startsWith("/intervention-playbooks") ||
    request.nextUrl.pathname.startsWith("/toolkit-library") ||
    request.nextUrl.pathname.startsWith("/school-toolkit") ||
    request.nextUrl.pathname.startsWith("/community-resources") ||
    request.nextUrl.pathname.startsWith("/social-stories") ||
    request.nextUrl.pathname.startsWith("/parent-handouts") ||
    request.nextUrl.pathname.startsWith("/group-curriculum") ||
    request.nextUrl.pathname.startsWith("/progress-monitoring") ||
    request.nextUrl.pathname.startsWith("/crisis-toolkit") ||
    request.nextUrl.pathname.startsWith("/nj-cst-hub") ||
    request.nextUrl.pathname.startsWith("/nj-pack") ||
    request.nextUrl.pathname.startsWith("/teacher-toolkit") ||
    request.nextUrl.pathname.startsWith("/billing") ||
    request.nextUrl.pathname.startsWith("/ai-document-builder") ||
    request.nextUrl.pathname.startsWith("/intervention-recommender") ||
    request.nextUrl.pathname.startsWith("/adaptsw-copilot") ||
    request.nextUrl.pathname.startsWith("/school-clinical-connector") ||
    request.nextUrl.pathname.startsWith("/what-should-i-use") ||
    request.nextUrl.pathname.startsWith("/pricing") ||
    request.nextUrl.pathname.startsWith("/privacy-policy") ||
    request.nextUrl.pathname.startsWith("/terms-of-use") ||
    request.nextUrl.pathname.startsWith("/no-phi-policy") ||
    request.nextUrl.pathname.startsWith("/crisis-disclaimer") ||
    request.nextUrl.pathname.startsWith("/professional-disclaimer") ||
    request.nextUrl.pathname.startsWith("/ai-use-disclaimer") ||
    request.nextUrl.pathname.startsWith("/iic-toolkit") ||
    request.nextUrl.pathname.startsWith("/clinical-documentation") ||
    request.nextUrl.pathname.startsWith("/documents");

  if (protectedPath && !user) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"]
};
