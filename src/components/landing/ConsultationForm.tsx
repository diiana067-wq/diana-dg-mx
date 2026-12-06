import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PROJECT_TYPES, consultationSchema, type ConsultationInput } from "@/lib/consultation";
import { submitConsultation } from "@/lib/consultation.functions";
import { submitConsultationDirect } from "@/lib/consultation.direct";

// Replaced at build time: true only for the static GitHub Pages build, which
// has no server to run the server function.
declare const __PAGES_STATIC__: boolean;

type Errors = Partial<Record<"name" | "email" | "projectType" | "description", string>>;

export function ConsultationForm() {
  const submit = useServerFn(submitConsultation);
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  const mutation = useMutation({
    mutationFn: async (data: ConsultationInput) =>
      __PAGES_STATIC__ ? submitConsultationDirect(data) : submit({ data }),
  });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = consultationSchema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Errors;
        next[key] ??= key === "projectType" ? "Elige un tipo de proyecto" : issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    const res = await mutation.mutateAsync(parsed.data);
    if (res.ok) setDone(true);
  }

  if (done) {
    return (
      <div className="rounded-lg border bg-card p-10 text-center">
        <h3 className="text-2xl font-semibold">¡Gracias por escribirme!</h3>
        <p className="mt-3 text-muted-foreground">Recibí tu solicitud y te responderé por correo.</p>
      </div>
    );
  }

  const failed = mutation.isError || mutation.data?.ok === false;
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-lg border bg-card p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Nombre" error={errors.name}>
          <Input id="name" name="name" maxLength={100} autoComplete="name" />
        </Field>
        <Field id="email" label="Correo electrónico" error={errors.email}>
          <Input id="email" name="email" type="email" maxLength={255} autoComplete="email" />
        </Field>
      </div>
      <Field id="projectType" label="Tipo de proyecto" error={errors.projectType}>
        <select id="projectType" name="projectType" defaultValue="" className="h-10 w-full rounded-md border border-input bg-card px-3 text-sm">
          <option value="" disabled>Selecciona una opción</option>
          {PROJECT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </Field>
      <Field id="description" label="¿Qué necesitas?" error={errors.description}>
        <Textarea id="description" name="description" rows={5} maxLength={1000} />
      </Field>
      {failed && <p className="text-sm text-destructive">No se pudo enviar. Inténtalo de nuevo en un momento.</p>}
      <Button type="submit" size="lg" className="w-full" disabled={mutation.isPending}>
        {mutation.isPending ? "Enviando…" : "Solicitar asesoría"}
      </Button>
    </form>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error: string | undefined; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
