/**
 * Clinic and helpline list per country ("Find a clinic near me").
 * Empty until the team supplies checked entries for each launch country; the
 * screen then shows the approved empty state with the local emergency number.
 */
export interface ClinicEntry {
  name: string;
  kind: 'clinic' | 'helpline';
  phone: string;
  /** Optional maps query or address for "Directions". */
  address?: string;
}

export const CLINICS: Record<string, ClinicEntry[]> = {};
