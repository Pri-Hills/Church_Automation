"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

import { defaultMembers, type Member, type MemberRole } from "@/lib/member-data";

type MembersContextValue = {
  members: Member[];
  addMember: (member: Omit<Member, "id">) => void;
};

const MembersContext = createContext<MembersContextValue | undefined>(undefined);
const storageKey = "church_automation_members";

export function MembersProvider({ children }: { children: React.ReactNode }) {
  const [members, setMembers] = useState<Member[]>(() => {
    if (typeof window === "undefined") return defaultMembers;
    const stored = window.localStorage.getItem(storageKey);
    if (!stored) return defaultMembers;
    try {
      const parsed = JSON.parse(stored) as Member[];
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : defaultMembers;
    } catch {
      return defaultMembers;
    }
  });

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(members));
  }, [members]);

  const addMember = (member: Omit<Member, "id">) => {
    const newMember: Member = {
      id: `m-${Date.now()}`,
      name: member.name,
      dateOfBirth: member.dateOfBirth,
      role: member.role as MemberRole,
      className: member.className || "Unassigned",
    };
    setMembers((prev) => [newMember, ...prev]);
  };

  const value = useMemo(() => ({ members, addMember }), [members]);
  return <MembersContext.Provider value={value}>{children}</MembersContext.Provider>;
}

export function useMembers() {
  const context = useContext(MembersContext);
  if (!context) {
    throw new Error("useMembers must be used within a MembersProvider");
  }
  return context;
}
