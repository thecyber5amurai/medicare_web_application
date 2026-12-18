CREATE OR REPLACE FUNCTION public.generate_patient_mrn()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
    IF NEW.role = 'patient'
       AND NEW.medical_record_number IS NULL THEN
        NEW.medical_record_number :=
            'MRN-' || lpad(
                nextval('public.patient_mrn_seq')::text,
                6,
                '0'
            );
    END IF;

    RETURN NEW;
END;
$$;

CREATE TRIGGER before_profile_insert_generate_mrn
BEFORE INSERT ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION public.generate_patient_mrn();