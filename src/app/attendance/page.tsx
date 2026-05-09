"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Save, Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useMembers } from "@/context/members-context";
import {
  fetchAttendanceForService,
  saveAttendanceForService,
  type AttendanceState,
  type ServiceKey,
} from "@/lib/church-data";

const initialAttendance: Record<ServiceKey, Record<string, AttendanceState>> = { service1: {}, service2: {} };

export default function AttendancePage() {
  const { members } = useMembers();
  const [activeService, setActiveService] = useState<ServiceKey>("service1");
  const [attendance, setAttendance] = useState(initialAttendance);
  const [savedMessage, setSavedMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isLoadingService, setIsLoadingService] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const ensureServiceData = async (service: ServiceKey) => {
    setIsLoadingService(true);
    try {
      const map = await fetchAttendanceForService(service);
      setAttendance((prev) => ({
        ...prev,
        [service]: map,
      }));
    } catch {
      setSavedMessage("Could not load attendance from Supabase.");
    } finally {
      setIsLoadingService(false);
    }
  };

  const presentCount = useMemo(
    () =>
      members.filter((member) => (attendance[activeService][member.id] ?? "Absent") === "Present")
        .length,
    [activeService, attendance, members],
  );

  const visibleMembers = useMemo(
    () =>
      members.filter((member) =>
        member.name.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    [members, searchQuery],
  );

  const toggleAttendance = (memberId: string, nextState: AttendanceState) => {
    setAttendance((prev) => ({
      ...prev,
      [activeService]: {
        ...prev[activeService],
        [memberId]: nextState,
      },
    }));
  };

  const saveAttendance = () => {
    const rows = members.map((member) => ({
      memberId: member.id,
      status: (attendance[activeService][member.id] ?? "Absent") as AttendanceState,
    }));

    setIsSaving(true);
    void saveAttendanceForService(activeService, rows)
      .then(() => {
        setSavedMessage(
          `Attendance saved for ${activeService === "service1" ? "1st Service" : "2nd Service"}.`,
        );
      })
      .catch(() => {
        setSavedMessage("Could not save attendance to Supabase.");
      })
      .finally(() => {
        setIsSaving(false);
        setTimeout(() => setSavedMessage(""), 2500);
      });
  };

  const onSearch = () => {
    setSearchQuery(searchInput.trim());
  };

  useEffect(() => {
    void ensureServiceData(activeService);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <section className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Attendance</h1>
          <p className="text-sm text-slate-600">
            Take attendance separately for 1st service and 2nd service.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={activeService === "service1" ? "default" : "outline"}
            onClick={() => {
              setActiveService("service1");
              void ensureServiceData("service1");
            }}
          >
            1st Service
          </Button>
          <Button
            variant={activeService === "service2" ? "default" : "outline"}
            onClick={() => {
              setActiveService("service2");
              void ensureServiceData("service2");
            }}
          >
            2nd Service
          </Button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Current Service</CardDescription>
            <CardTitle>{activeService === "service1" ? "1st Service" : "2nd Service"}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Listed</CardDescription>
            <CardTitle>{members.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Present Count</CardDescription>
            <CardTitle className="flex items-center gap-2">
              {presentCount}
              <CheckCircle2 className="size-4 text-emerald-600" />
            </CardTitle>
          </CardHeader>
        </Card>
      </section>

      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle>Take Attendance</CardTitle>
            <CardDescription>
              Mark each person as present or absent for{" "}
              {activeService === "service1" ? "1st Service" : "2nd Service"}.
            </CardDescription>
          </div>
          <Button onClick={saveAttendance} disabled={isSaving || isLoadingService}>
            <Save className="size-4" />
            {isSaving ? "Saving..." : "Save Attendance"}
          </Button>
        </CardHeader>
        <CardContent>
          {isLoadingService && (
            <div className="mb-4 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600">
              Loading service attendance...
            </div>
          )}
          <div className="mb-4 flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search member by name"
              className="h-10 flex-1 rounded-md border border-slate-300 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-blue-300"
            />
            <Button onClick={onSearch}>
              <Search className="size-4" />
              Search
            </Button>
          </div>

          {savedMessage && (
            <div className="mb-4 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
              {savedMessage}
            </div>
          )}

          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 text-left text-slate-600">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Class</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {visibleMembers.length > 0 ? (
                  visibleMembers.map((member) => {
                  const status = attendance[activeService][member.id] ?? "Absent";
                  return (
                    <tr key={member.id} className="border-t border-slate-200">
                      <td className="px-4 py-3 font-medium text-slate-900">{member.name}</td>
                      <td className="px-4 py-3 text-slate-700">{member.className || "Unassigned"}</td>
                      <td className="px-4 py-3">
                        <Badge variant="secondary">{member.role}</Badge>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant={status === "Present" ? "default" : "outline"}
                            onClick={() => toggleAttendance(member.id, "Present")}
                          >
                            Present
                          </Button>
                          <Button
                            size="sm"
                            variant={status === "Absent" ? "default" : "outline"}
                            onClick={() => toggleAttendance(member.id, "Absent")}
                          >
                            Absent
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                  })
                ) : (
                  <tr className="border-t border-slate-200">
                    <td colSpan={4} className="px-4 py-6 text-center text-slate-500">
                      No member found for &quot;{searchQuery}&quot;.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
