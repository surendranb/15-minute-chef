
-- Usage logs for reporting
CREATE TABLE IF NOT EXISTS public.usage_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id),
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.usage_logs ENABLE ROW LEVEL SECURITY;

-- Simple reporting view (optional but helpful)
CREATE OR REPLACE VIEW public.daily_usage AS
SELECT 
  date_trunc('day', created_at) as day,
  count(DISTINCT user_id) as unique_users,
  count(*) as total_generations
FROM public.usage_logs
GROUP BY 1
ORDER BY 1 DESC;
