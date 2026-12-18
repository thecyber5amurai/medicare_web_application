ALTER TABLE public.profiles
ADD COLUMN sms_reminders_enabled boolean NOT NULL DEFAULT false;

ALTER TABLE public.profiles
ADD COLUMN agreed_to_terms_at timestamptz;