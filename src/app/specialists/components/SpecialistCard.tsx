import Image from "next/image";
import { Calendar, Building2, Check } from "lucide-react";
import type { Database } from "@/types/database.types";
import { Button } from "../../components/ui/Button";

interface SpecialistCardProps {
  id: string;
  professional_title: string | null;
  consultation_fee: number | null;
  experience_years: number | null;
  qualification: string | null;
  hospital: string | null;
  is_available: boolean | null;
  is_verified: Database["public"]["Enums"]["is_verified"];
  profile: {
    first_name: string | null;
    last_name: string | null;
    avatar_url: string | null;
  } | null;
  specialist_departments: {
    department: {
      id: string;
      name: string;
    } | null;
  }[];
}

export default function SpecialistCard({
  specialist,
}: {
  specialist: SpecialistCardProps;
}) {
  const firstName = specialist.profile?.first_name ?? "";
  const lastName = specialist.profile?.last_name ?? "";

  const fullName =
    [specialist.professional_title, firstName, lastName]
      .filter(Boolean)
      .join(" ") || "Medical Specialist";

  const initials =
    `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase() || "S";

  const specialties = specialist.specialist_departments
    .map((item) => item.department?.name)
    .filter((name): name is string => Boolean(name));

  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all hover:shadow-md">
      {/* Top Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        {/* Left: Avatar & Info */}
        <div className="flex min-w-0 flex-1 items-start gap-4">
          {/* Avatar with Verified Status Badge */}
          <div className="relative shrink-0">
            {specialist.profile?.avatar_url ? (
              <Image
                src={specialist.profile.avatar_url}
                alt={fullName}
                width={96}
                height={96}
                className="h-[72px] w-[72px] rounded-full object-cover"
              />
            ) : (
              <div
                className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-sky-100 text-xl font-bold text-sky-700"
                aria-label={fullName}
              >
                {initials}
              </div>
            )}

            {specialist.is_verified === "approved" && (
              <span
                aria-label="Verified physician"
                className="absolute bottom-0 right-0 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-white ring-2 ring-white"
              >
                <Check className="h-4 w-4" />
              </span>
            )}
          </div>

          {/* Details */}
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-bold text-slate-900">{fullName}</h2>

              {specialist.qualification && (
                <span className="text-base font-bold uppercase text-slate-900">
                  {specialist.qualification}
                </span>
              )}

              {specialist.is_verified === "approved" && (
                <span className="inline-flex items-center rounded-full bg-blue-50/80 px-2.5 py-0.5 text-xs font-medium text-sky-700">
                  Verified Physician
                </span>
              )}
            </div>

            {specialties.length > 0 && (
              <p className="text-base font-medium text-sky-600">
                {specialties.join(" • ")}
              </p>
            )}

            {(specialist.hospital || specialist.experience_years !== null) && (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500">
                {specialist.hospital && (
                  <span className="inline-flex items-start gap-1.5">
                    <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span>{specialist.hospital}</span>
                  </span>
                )}

                {specialist.experience_years !== null && (
                  <span>{specialist.experience_years} yrs experience</span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right: Consultation Pricing */}
        <div className="shrink-0 text-left sm:text-right">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Consultation
          </span>
          <div className="text-xl font-bold text-slate-900">
            {specialist.consultation_fee !== null
              ? `$${specialist.consultation_fee}`
              : "N/A"}
          </div>
        </div>
      </div>

      {/* Bottom Footer Section pinned to bottom for equal-height grid rows */}
      <div className="mt-auto pt-5">
        <hr className="mb-5 border-slate-100" />

        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="secondary"
            size="md"
            href={`/specialists/${specialist.id}`}
          >
            View Profile
          </Button>
          <Button
            variant="primary"
            size="md"
            href="/book-appointment"
            className="gap-2"
          >
            <Calendar className="h-4 w-4 text-white" />
            Book Appointment
          </Button>
        </div>
      </div>
    </article>
  );
}