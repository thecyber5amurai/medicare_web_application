import { AlertCircle, Search } from "lucide-react";
import { createClient } from "../lib/supabase/server";
import SpecialistFilter from "../components/specialists/SpecialistsFilter";
import EmptyState from "../components/ui/EmptyState";
import { Button } from "../components/ui/Button";

export default async function SpecialistsPage() {
  const supabase = await createClient();

  // Fetch specialists and departments in parallel since neither query depends on the other.
  const [
    { data: specialists, error: specialistsError },
    { data: specialties, error: specialtiesError },
  ] = await Promise.all([
    supabase.from("specialists").select(`
      id,
      professional_title,
      consultation_fee,
      experience_years,
      qualification,
      hospital,
      is_verified,
      is_available,
      profile:profiles!specialists_profile_id_fkey (
        first_name,
        last_name,
        avatar_url
      ),
      specialist_departments (
        department:departments (
          id,
          name
        )
      )
    `),
    supabase.from("departments").select("id, name").order("name"),
  ]);

  if (specialistsError) {
    console.error("Error fetching specialists:", specialistsError);
  }
  if (specialtiesError) {
    console.error("Error fetching departments:", specialtiesError);
  }

  const hasError = Boolean(specialistsError || specialtiesError);
  const specialistList = specialists ?? [];
  const specialtyList = specialties ?? [];

  return (
    <div className="flex flex-col gap-8">
      {/* Shared page header rendered once across all states */}
      <div className="space-y-3 max-w-2xl px-4 sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50/80 text-sky-500 text-xs font-medium border border-indigo-100/50">
          <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
          <span>Verified Medical Staff • Board Certified Directory</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Find Qualified Medical Specialists
        </h1>

        <p className="text-slate-600 text-base leading-relaxed max-w-7xl">
          Connect with board-certified physicians for in-person consultations and telehealth appointments with real-time booking availability
        </p>
      </div>

      {/* Body swaps cleanly between error, empty directory, and active filter view */}
      {hasError ? (
        <div className="px-6">
          <EmptyState
            icon={<AlertCircle className="w-6 h-6 text-red-600" />}
            title="Unable to load specialists"
            description="There was a problem loading the specialist directory. Please try again later or reach out to our care team."
            action={
              <Button href="/contact" variant="secondary" size="sm">
                Contact Care Team
              </Button>
            }
          />
        </div>
      ) : specialistList.length === 0 ? (
        <div className="px-6">
          <EmptyState
            icon={<Search className="w-6 h-6" />}
            title="No specialists available yet"
            description="Our medical directory is currently being updated. Please check back soon or contact us for assistance."
            action={
              <Button href="/contact" variant="primary" size="sm">
                Contact Us
              </Button>
            }
          />
        </div>
      ) : (
        <SpecialistFilter
          specialists={specialistList}
          specialties={specialtyList}
        />
      )}
    </div>
  );
}