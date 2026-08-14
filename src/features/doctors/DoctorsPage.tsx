import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Search, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { DoctorFilters } from "@/features/doctors/DoctorFilters";
import { DoctorResultCard } from "@/features/doctors/DoctorResultCard";
import { doctorApi, userApi, type Doctor } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

export function DoctorsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { user } = useAuth();

  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState(searchParams.get("search") || "");
  const [locationTerm, setLocationTerm] = useState(searchParams.get("location") || "");
  const [selectedSpecialty, setSelectedSpecialty] = useState<string | null>(
    searchParams.get("specialty") || null,
  );
  const [minRating, setMinRating] = useState<number | null>(
    searchParams.get("rating") ? Number(searchParams.get("rating")) : null,
  );
  const [availability, setAvailability] = useState<string | null>(
    searchParams.get("availability") || null,
  );
  const [sort, setSort] = useState(searchParams.get("sort") || "recommended");

  const [results, setResults] = useState<Doctor[]>([]);
  const [savedDoctorIds, setSavedDoctorIds] = useState<Set<string>>(new Set());
  const [specialties, setSpecialties] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  // Sync state when URL params change
  useEffect(() => {
    setSearchTerm(searchParams.get("search") || "");
    setLocationTerm(searchParams.get("location") || "");
    setSelectedSpecialty(searchParams.get("specialty") || null);
    setMinRating(searchParams.get("rating") ? Number(searchParams.get("rating")) : null);
    setAvailability(searchParams.get("availability") || null);
    setSort(searchParams.get("sort") || "recommended");
  }, [searchParams]);

  // Load saved doctors if logged in
  useEffect(() => {
    if (user) {
      userApi
        .savedDoctors()
        .then((doctors) => setSavedDoctorIds(new Set(doctors.map((d) => d._id))))
        .catch(() => undefined);
    } else {
      setSavedDoctorIds(new Set());
    }
  }, [user]);

  // Fetch doctors matching query params
  useEffect(() => {
    const params = new URLSearchParams();
    if (searchTerm.trim()) params.set("search", searchTerm.trim());
    if (selectedSpecialty) params.set("specialty", selectedSpecialty);
    if (minRating) params.set("minRating", String(minRating));
    params.set("sort", sort);

    setIsLoading(true);
    setError("");

    doctorApi
      .list(`?${params.toString()}`)
      .then((doctors) => {
        let filtered = doctors;
        if (locationTerm.trim()) {
          const locLower = locationTerm.toLowerCase();
          filtered = filtered.filter((d) => d.location.toLowerCase().includes(locLower));
        }
        if (availability === "today") {
          filtered = filtered.filter((d) => d.nextAvailability.toLowerCase().includes("today"));
        }
        setResults(filtered);
      })
      .catch((e) => setError(e.message))
      .finally(() => setIsLoading(false));
  }, [searchTerm, locationTerm, selectedSpecialty, minRating, availability, sort]);

  // Load stable specialty options
  useEffect(() => {
    doctorApi
      .list()
      .then((doctors) =>
        setSpecialties([...new Set(doctors.map((doctor) => doctor.specialty))]),
      )
      .catch(() => setSpecialties([]));
  }, []);

  const updateUrlParams = (newParams: Record<string, string | null>) => {
    const current = new URLSearchParams(searchParams);
    Object.entries(newParams).forEach(([key, val]) => {
      if (val) {
        current.set(key, val);
      } else {
        current.delete(key);
      }
    });
    setSearchParams(current, { replace: true });
  };

  const handleSearchSubmit = (event?: FormEvent<HTMLFormElement>) => {
    event?.preventDefault();
    updateUrlParams({
      search: searchTerm.trim() || null,
      location: locationTerm.trim() || null,
    });
  };

  const handleSpecialtyChange = (spec: string | null) => {
    setSelectedSpecialty(spec);
    updateUrlParams({ specialty: spec });
  };

  const handleRatingChange = (rating: number | null) => {
    setMinRating(rating);
    updateUrlParams({ rating: rating ? String(rating) : null });
  };

  const handleAvailabilityChange = (avail: string | null) => {
    setAvailability(avail);
    updateUrlParams({ availability: avail });
  };

  const handleSortChange = (newSort: string) => {
    setSort(newSort);
    updateUrlParams({ sort: newSort });
  };

  const resetFilters = () => {
    setSelectedSpecialty(null);
    setMinRating(null);
    setAvailability(null);
    setSearchTerm("");
    setLocationTerm("");
    setSort("recommended");
    setSearchParams({});
  };

  return (
    <main className="bg-muted pb-16 sm:pb-24">
      <section className="bg-background py-10 sm:py-14">
        <div className="page-shell">
          <p className="text-sm font-bold text-primary">Find doctors</p>
          <h1 className="mt-2 max-w-2xl font-display text-3xl font-extrabold tracking-[-0.04em] text-balance sm:text-4xl">
            Find a doctor you’ll feel good about.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
            Compare credible patient experiences, verified credentials, and
            availability in one calm place.
          </p>
          <form
            onSubmit={handleSearchSubmit}
            className="mt-7 grid gap-2 rounded-2xl border border-border bg-card p-2 shadow-card md:grid-cols-[1fr_0.72fr_auto]"
          >
            <label className="flex items-center gap-2 rounded-xl px-3 py-2.5 md:border-r md:border-border cursor-text">
              <Search aria-hidden="true" className="size-4 text-primary shrink-0" />
              <input
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-subtle-foreground"
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Specialty, condition or doctor name"
                value={searchTerm}
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm("");
                    updateUrlParams({ search: null });
                  }}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="size-3.5" />
                </button>
              )}
            </label>
            <label className="flex items-center gap-2 rounded-xl px-3 py-2.5 cursor-text">
              <MapPin aria-hidden="true" className="size-4 text-primary shrink-0" />
              <input
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-subtle-foreground"
                onChange={(event) => setLocationTerm(event.target.value)}
                placeholder="City or area (e.g. Bengaluru)"
                value={locationTerm}
              />
              {locationTerm && (
                <button
                  type="button"
                  onClick={() => {
                    setLocationTerm("");
                    updateUrlParams({ location: null });
                  }}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="size-3.5" />
                </button>
              )}
            </label>
            <Button className="rounded-xl px-6" type="submit">
              Search
            </Button>
          </form>
        </div>
      </section>

      <section className="page-shell pt-8 sm:pt-10">
        <div className="grid gap-6 lg:grid-cols-[16rem_minmax(0,1fr)]">
          <div className="hidden lg:block">
            <DoctorFilters
              availability={availability}
              minRating={minRating}
              onReset={resetFilters}
              selectedSpecialty={selectedSpecialty}
              setAvailability={handleAvailabilityChange}
              setMinRating={handleRatingChange}
              setSelectedSpecialty={handleSpecialtyChange}
              specialties={specialties}
            />
          </div>
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">
                    {results.length} doctor{results.length === 1 ? "" : "s"}
                  </strong>{" "}
                  matching your search
                </p>
                <p className="mt-1 text-xs text-subtle-foreground">
                  Profiles are verified before publication.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  className="lg:hidden"
                  onClick={() => setIsFiltersOpen(true)}
                  size="sm"
                  variant="outline"
                >
                  <SlidersHorizontal aria-hidden="true" />
                  Filters
                </Button>
                <label className="sr-only" htmlFor="sort-doctors">
                  Sort results
                </label>
                <select
                  className="h-9 rounded-lg border border-border bg-card px-3 text-xs font-bold outline-none focus:ring-2 focus:ring-ring"
                  id="sort-doctors"
                  onChange={(e) => handleSortChange(e.target.value)}
                  value={sort}
                >
                  <option value="recommended">Recommended</option>
                  <option value="rating">Highest rated</option>
                  <option value="distance">Nearest</option>
                </select>
              </div>
            </div>
            <div className="mt-5 space-y-4">
              {isLoading ? (
                <div className="rounded-2xl border border-border bg-card p-12 text-center text-sm text-muted-foreground animate-pulse">
                  Searching verified doctors…
                </div>
              ) : error ? (
                <p className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
                  {error}
                </p>
              ) : results.length ? (
                results.map((doctor) => (
                  <DoctorResultCard
                    doctor={doctor}
                    key={doctor._id}
                    isSaved={savedDoctorIds.has(doctor._id)}
                    onToggleSave={(isNowSaved) => {
                      const updated = new Set(savedDoctorIds);
                      if (isNowSaved) updated.add(doctor._id);
                      else updated.delete(doctor._id);
                      setSavedDoctorIds(updated);
                    }}
                  />
                ))
              ) : (
                <div className="rounded-2xl border border-dashed border-border bg-card p-10 text-center">
                  <h2 className="font-display text-lg font-extrabold">
                    No doctors match those filters.
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Try clearing a filter or searching a different specialty or location.
                  </p>
                  <Button
                    className="mt-5"
                    onClick={resetFilters}
                    variant="outline"
                  >
                    Reset all filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {isFiltersOpen && (
          <motion.div
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[60] bg-foreground/20 p-4 lg:hidden backdrop-blur-sm"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            onClick={() => setIsFiltersOpen(false)}
          >
            <motion.div
              animate={{ y: 0 }}
              className="ml-auto h-full max-w-sm overflow-y-auto rounded-2xl bg-card p-5 shadow-float"
              exit={{ y: 24 }}
              initial={{ y: 24 }}
              onClick={(event) => event.stopPropagation()}
            >
              <DoctorFilters
                availability={availability}
                isMobile
                minRating={minRating}
                onClose={() => setIsFiltersOpen(false)}
                onReset={resetFilters}
                selectedSpecialty={selectedSpecialty}
                setAvailability={handleAvailabilityChange}
                setMinRating={handleRatingChange}
                setSelectedSpecialty={handleSpecialtyChange}
                specialties={specialties}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
