CREATE SEQUENCE IF NOT EXISTS public.patient_mrn_seq START 1;
ALTER TABLE public.profiles
ADD COLUMN medical_record_number text UNIQUE;
UPDATE public.profiles SET medical_record_number = 'MRN-' || lpad(nextval('public.patient_mrn_seq')::text, 6, '0' )
WHERE role = 'patient' AND medical_record_number IS NULL;

ALTER TABLE public.profiles
ADD CONSTRAINT profiles_mrn_by_role_check CHECK ((role = 'patient' AND NULLIF(trim(medical_record_number), '') IS NOT NULL) OR (role <> 'patient' AND medical_record_number IS NULL));
