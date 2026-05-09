"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

import { createMember, fetchMembers } from "@/lib/church-data";
import { defaultMembers, type Member } from "@/lib/member-data";

type MembersContextValue = {
  members: Member[];
  isLoading: boolean;
  addMember: (member: Omit<Member, "id">) => Promise<void>;
  reloadMembers: () => Promise<void>;
};

const MembersContext = createContext<MembersContextValue | undefined>(undefined);

export function MembersProvider({ children }: { children: React.ReactNode }) {
  const [members, setMembers] = useState<Member[]>(defaultMembers);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadMembers = async () => {
      try {
        const rows = await fetchMembers();
        setMembers(rows);
      } catch {
        setMembers(defaultMembers);
      } finally {
        setIsLoading(false);
      }
    };

    void loadMembers();
  }, []);

  const reloadMembers = async () => {
    const rows = await fetchMembers();
    setMembers(rows);
  };

  const addMember = async (member: Omit<Member, "id">) => {
    const created = await createMember(member);
    setMembers((prev) => [created, ...prev]);
  };

  const value = useMemo(
    () => ({ members, isLoading, addMember, reloadMembers }),
    [members, isLoading],
  );

  return <MembersContext.Provider value={value}>{children}</MembersContext.Provider>;
}

export function useMembers() {
  const context = useContext(MembersContext);
  if (!context) {
    throw new Error("useMembers must be used within a MembersProvider");
  }
  return context;
}
