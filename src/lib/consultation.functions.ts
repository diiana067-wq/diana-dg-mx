import { createServerFn } from "@tanstack/react-start";
import { consultationSchema } from "./consultation";

export const submitConsultation = createServerFn({ method: "POST" })
  .inputValidator((d) => consultationSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("consultation_requests").insert({
      name: data.name,
      email: data.email,
      project_type: data.projectType,
      description: data.description,
    });
    if (error) {
      console.error("consultation insert failed", error.message);
      return { ok: false as const };
    }
    return { ok: true as const };
  });
