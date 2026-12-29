/**
 * Demonstration instructor profiles. No names, photographs, backgrounds or
 * qualifications have been invented. Replace these placeholders with verified
 * details supplied by the school before publishing.
 */
export type InstructorProfile = {
  id: string;
  label: string;
  name: string | null;
  background: string | null;
  qualifications: string[] | null;
  expertise: string[] | null;
  placeholder: true;
};

export const instructorProfiles: InstructorProfile[] = [
  {
    id: "profile-01",
    label: "Instructor profile 01",
    name: null,
    background: null,
    qualifications: null,
    expertise: null,
    placeholder: true,
  },
  {
    id: "profile-02",
    label: "Instructor profile 02",
    name: null,
    background: null,
    qualifications: null,
    expertise: null,
    placeholder: true,
  },
  {
    id: "profile-03",
    label: "Instructor profile 03",
    name: null,
    background: null,
    qualifications: null,
    expertise: null,
    placeholder: true,
  },
];
