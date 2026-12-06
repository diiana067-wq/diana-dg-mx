import { supabase } from "@/integrations/supabase/client";
import type { ConsultationInput } from "./consultation";

/**
 * Static-host path (GitHub Pages): there is no server to run the server
 * function, so the browser inserts the request itself. The table grants anon
 * INSERT only — no read, update or delete — and the policy repeats the form's
 * validation rules so a hand-made request is rejected the same way.
 */
export async function submitConsultationDirect(input: ConsultationInput) {
  const { error } = await supabase.from("consultation_requests").insert({
    name: input.name,
    email: input.email,
    project_type: input.projectType,
    description: input.description,
  });
  if (error) {
    console.error("consultation direct insert failed", error.message);
    return { ok: false as const };
  }
  return { ok: true as const };
}
