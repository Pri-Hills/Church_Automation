import { defaultMembers, type Member, type MemberRole } from "@/lib/member-data";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

export type ServiceKey = "service1" | "service2";
export type AttendanceState = "Present" | "Absent";

type MemberInsertInput = {
  name: string;
  dateOfBirth: string;
  role: MemberRole;
  className?: string;
};

type AttendanceRow = {
  memberId: string;
  status: AttendanceState;
};

export async function fetchMembers() {
  if (!isSupabaseConfigured || !supabase) return defaultMembers;

  const { data, error } = await supabase
    .from("members")
    .select("id, name, date_of_birth, role, class_name")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return (data ?? []).map((row) => ({
    id: String(row.id),
    name: row.name,
    dateOfBirth: row.date_of_birth,
    role: row.role as MemberRole,
    className: row.class_name || "Unassigned",
  })) satisfies Member[];
}

export async function createMember(input: MemberInsertInput) {
  if (!isSupabaseConfigured || !supabase) {
    return {
      id: `m-${Date.now()}`,
      name: input.name,
      dateOfBirth: input.dateOfBirth,
      role: input.role,
      className: input.className || "Unassigned",
    } satisfies Member;
  }

  const { data, error } = await supabase
    .from("members")
    .insert({
      name: input.name,
      date_of_birth: input.dateOfBirth,
      role: input.role,
      class_name: input.className || "Unassigned",
    })
    .select("id, name, date_of_birth, role, class_name")
    .single();

  if (error) throw error;

  return {
    id: String(data.id),
    name: data.name,
    dateOfBirth: data.date_of_birth,
    role: data.role as MemberRole,
    className: data.class_name || "Unassigned",
  } satisfies Member;
}

export async function fetchAttendanceForService(service: ServiceKey) {
  if (!isSupabaseConfigured || !supabase) return {} as Record<string, AttendanceState>;

  const { data, error } = await supabase
    .from("attendance")
    .select("member_id, status")
    .eq("service", service);

  if (error) throw error;

  const map: Record<string, AttendanceState> = {};
  for (const row of data ?? []) {
    map[String(row.member_id)] = row.status as AttendanceState;
  }
  return map;
}

export async function saveAttendanceForService(service: ServiceKey, rows: AttendanceRow[]) {
  if (!isSupabaseConfigured || !supabase) return;

  const payload = rows.map((row) => ({
    service,
    member_id: row.memberId,
    status: row.status,
  }));

  const { error } = await supabase
    .from("attendance")
    .upsert(payload, { onConflict: "service,member_id" });

  if (error) throw error;
}
