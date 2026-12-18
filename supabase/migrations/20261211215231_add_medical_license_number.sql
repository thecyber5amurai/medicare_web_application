ALTER TABLE public.specialists
ADD COLUMN medical_license_number text;

UPDATE public.specialists
SET medical_license_number = 'MLN-' || id::text
WHERE medical_license_number IS NULL;

ALTER TABLE public.specialists
ALTER COLUMN medical_license_number SET NOT NULL;

ALTER TABLE public.specialists
ADD CONSTRAINT specialists_medical_license_number_unique
UNIQUE (medical_license_number);

ALTER TABLE public.specialists
ADD CONSTRAINT specialists_medical_license_number_not_blank
CHECK (NULLIF(trim(medical_license_number), '') IS NOT NULL);