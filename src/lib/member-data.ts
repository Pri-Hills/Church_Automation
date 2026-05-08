export type MemberRole = "Member" | "Administrator" | "Class Facilitator" | "Follow-up Team";

export type Member = {
  id: string;
  name: string;
  dateOfBirth: string;
  role: MemberRole;
  className?: string;
};

export const roleOptions: MemberRole[] = [
  "Member",
  "Administrator",
  "Class Facilitator",
  "Follow-up Team",
];

export const defaultMembers: Member[] = [
  { id: "m-1", name: "Favour A.", dateOfBirth: "2016-02-14", role: "Member", className: "Class 2" },
  {
    id: "m-2",
    name: "Sis. Ruth",
    dateOfBirth: "1990-10-03",
    role: "Class Facilitator",
    className: "Class 6",
  },
  {
    id: "m-3",
    name: "Bro. Daniel",
    dateOfBirth: "1988-07-11",
    role: "Administrator",
    className: "Class 1",
  },
  { id: "m-4", name: "Miriam K.", dateOfBirth: "2014-09-20", role: "Member", className: "Class 1" },
  {
    id: "m-5",
    name: "Sis. Peace",
    dateOfBirth: "1992-01-06",
    role: "Follow-up Team",
    className: "Class 4",
  },
  { id: "m-6", name: "Joel T.", dateOfBirth: "2013-12-15", role: "Member", className: "Class 5" },
  { id: "m-7", name: "Ruth N.", dateOfBirth: "2015-06-05", role: "Member", className: "Class 3" },
];
