CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id) WITH CHECK (auth.uid() = id);


REVOKE UPDATE ON public.profiles FROM authenticated;
GRANT UPDATE (first_name, last_name, date_of_birth, gender, phone, sms_reminders_enabled, avatar_url) ON public.profiles TO authenticated;

-- 3. Update the trigger function to insert into public.profiles
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.profiles (
    id,
    first_name,
    last_name,
    date_of_birth,
    gender,
    phone,
    sms_reminders_enabled,
    agreed_to_terms_at
  )
  VALUES (
    new.id,
    new.raw_user_meta_data ->> 'first_name',
    new.raw_user_meta_data ->> 'last_name',
    NULLIF(new.raw_user_meta_data ->> 'date_of_birth', '')::date,
    new.raw_user_meta_data ->> 'gender',
    new.raw_user_meta_data ->> 'phone',
    COALESCE((new.raw_user_meta_data ->> 'sms_reminders_enabled')::boolean, false),
    CASE WHEN (new.raw_user_meta_data ->> 'agreed_to_terms')::boolean IS TRUE THEN NOW() ELSE NULL END
  );
  RETURN new;
END;
$$;

-- 4. Re-create the trigger cleanly
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();