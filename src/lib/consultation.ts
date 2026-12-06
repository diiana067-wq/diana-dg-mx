import { z } from "zod";

export const PROJECT_TYPES = [
  "Diseño gráfico digital",
  "Diseño para medios impresos",
  "Consultoría en diseño gráfico",
  "Otro",
] as const;

export const consultationSchema = z.object({
  name: z.string().trim().min(1, "Escribe tu nombre").max(100),
  email: z.string().trim().email("Correo no válido").max(255),
  projectType: z.enum(PROJECT_TYPES),
  description: z.string().trim().min(10, "Cuéntame un poco más (mín. 10 caracteres)").max(1000),
});
export type ConsultationInput = z.infer<typeof consultationSchema>;
