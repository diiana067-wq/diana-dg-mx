-- Public visitors may submit a consultation request from the static (GitHub Pages) build.
-- Insert-only: no read, update or delete is granted to anon.
GRANT INSERT ON public.consultation_requests TO anon;

ALTER TABLE public.consultation_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "consultation requests anon insert"
  ON public.consultation_requests
  FOR INSERT
  TO anon
  WITH CHECK (
    char_length(trim(name)) between 1 and 100
    and char_length(trim(email)) between 3 and 255
    and email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
    and char_length(trim(description)) between 10 and 1000
    and project_type in (
      'Diseño gráfico digital',
      'Diseño para medios impresos',
      'Consultoría en diseño gráfico',
      'Otro'
    )
  );