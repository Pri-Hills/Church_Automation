"use client";

import {
  AlertTriangle,
  ArrowRight,
  BellRing,
  Calendar,
  CheckCircle2,
  Clock3,
  UsersRound,
} from "lucide-react";
import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const summary = [
  { label: "Total Children", value: "286", hint: "Creche - Class 6" },
  { label: "Facilitators", value: "34", hint: "Across two services" },
  { label: "2-Week Red Flags", value: "9", hint: "Needs follow-up", warning: true },
  { label: "Today Birthdays", value: "3", hint: "Auto message queued" },
];

const classRoster = [
  { className: "Creche", service1: "28/33", service2: "25/33", facilitator: "Sis. Adaeze" },
  { className: "Class 1", service1: "31/36", service2: "30/36", facilitator: "Bro. Daniel" },
  { className: "Class 2", service1: "35/40", service2: "32/40", facilitator: "Sis. Miriam" },
  { className: "Class 3", service1: "26/31", service2: "24/31", facilitator: "Bro. Paul" },
  { className: "Class 4", service1: "20/26", service2: "22/26", facilitator: "Sis. Peace" },
  { className: "Class 5", service1: "18/22", service2: "17/22", facilitator: "Bro. Victor" },
  { className: "Class 6", service1: "16/18", service2: "15/18", facilitator: "Sis. Ruth" },
];

type ServiceKey = "service1" | "service2";

const attendanceByService: Record<
  ServiceKey,
  Array<{ name: string; className: string; status: "Present" | "Absent" }>
> = {
  service1: [
    { name: "Favour A.", className: "Class 2", status: "Present" },
    { name: "Joel T.", className: "Class 5", status: "Present" },
    { name: "Miriam K.", className: "Class 1", status: "Absent" },
    { name: "Ruth N.", className: "Class 3", status: "Present" },
    { name: "Goodness U.", className: "Creche", status: "Present" },
    { name: "David P.", className: "Class 6", status: "Absent" },
  ],
  service2: [
    { name: "Favour A.", className: "Class 2", status: "Absent" },
    { name: "Joel T.", className: "Class 5", status: "Present" },
    { name: "Miriam K.", className: "Class 1", status: "Present" },
    { name: "Ruth N.", className: "Class 3", status: "Absent" },
    { name: "Goodness U.", className: "Creche", status: "Present" },
    { name: "David P.", className: "Class 6", status: "Present" },
  ],
};

const redFlags = [
  { name: "Favour A.", role: "Class 2 Child", missed: "2 Sundays", owner: "Follow-up Team A" },
  { name: "Joel K.", role: "Class 5 Child", missed: "2 Sundays", owner: "Follow-up Team B" },
  { name: "Bro. Timothy", role: "Facilitator", missed: "2 Sundays", owner: "Dept. Head" },
];

const birthdays = [
  { name: "Goodness U.", contact: "Parent (Mrs U.)", channel: "WhatsApp", time: "08:00 AM" },
  { name: "Sis. Esther", contact: "Direct", channel: "SMS", time: "08:05 AM" },
  { name: "Praise N.", contact: "Parent (Mr N.)", channel: "WhatsApp", time: "08:10 AM" },
];

export default function DashboardPage() {
  const [activeService, setActiveService] = useState<ServiceKey>("service1");
  const selectedAttendance = attendanceByService[activeService];
  const selectedPresentCount = useMemo(
    () => selectedAttendance.filter((member) => member.status === "Present").length,
    [selectedAttendance],
  );

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <section className="rounded-2xl border border-slate-200 bg-gradient-to-r from-slate-950 to-blue-900 p-6 text-white shadow-xl">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <Badge className="bg-white/15 text-white">Children&apos;s Church Portal</Badge>
            <h1 className="text-3xl font-bold tracking-tight">Digital Attendance & Engagement System</h1>
            <p className="max-w-3xl text-sm text-slate-200">
              Manage both Sunday services, track absences automatically, and celebrate birthdays daily
              from one modern platform.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant={activeService === "service1" ? "secondary" : "outline"}
              className={
                activeService === "service1"
                  ? ""
                  : "border-white/40 bg-transparent text-white hover:bg-white/10"
              }
              onClick={() => setActiveService("service1")}
            >
              1st Service
            </Button>
            <Button
              variant={activeService === "service2" ? "secondary" : "outline"}
              className={
                activeService === "service2"
                  ? ""
                  : "border-white/40 bg-transparent text-white hover:bg-white/10"
              }
              onClick={() => setActiveService("service2")}
            >
              2nd Service
            </Button>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {summary.map((item) => (
          <Card key={item.label}>
            <CardHeader className="pb-2">
              <CardDescription>{item.label}</CardDescription>
              <CardTitle className="flex items-center gap-2 text-3xl">
                {item.value}
                {item.warning ? (
                  <AlertTriangle className="size-5 text-red-500" />
                ) : (
                  <CheckCircle2 className="size-5 text-emerald-500" />
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-slate-500">{item.hint}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>Facilitator Attendance Dashboard</CardTitle>
              <CardDescription>
                Viewing{" "}
                <span className="font-medium text-slate-700">
                  {activeService === "service1" ? "1st Service" : "2nd Service"}
                </span>{" "}
                attendance data
              </CardDescription>
            </div>
            <Button size="sm">Open Live Check-in</Button>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto rounded-lg border border-slate-200">
              <table className="min-w-full text-sm">
                <thead className="bg-slate-50 text-left text-slate-600">
                  <tr>
                    <th className="px-4 py-3">Class</th>
                    <th className="px-4 py-3">
                      {activeService === "service1" ? "1st Service" : "2nd Service"}
                    </th>
                    <th className="px-4 py-3">Facilitator</th>
                    <th className="px-4 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {classRoster.map((row) => (
                    <tr key={row.className} className="border-t border-slate-200">
                      <td className="px-4 py-3 font-medium">{row.className}</td>
                      <td className="px-4 py-3">
                        {activeService === "service1" ? row.service1 : row.service2}
                      </td>
                      <td className="px-4 py-3">{row.facilitator}</td>
                      <td className="px-4 py-3 text-right">
                        <Button size="sm" variant="secondary">
                          Mark Attendance
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 rounded-lg border border-slate-200">
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3">
                <p className="text-sm font-medium text-slate-800">
                  Who came for {activeService === "service1" ? "1st Service" : "2nd Service"}
                </p>
                <Badge variant="secondary">{selectedPresentCount} Present</Badge>
              </div>
              <div className="divide-y divide-slate-200">
                {selectedAttendance.map((person) => (
                  <div
                    key={`${activeService}-${person.name}`}
                    className="flex items-center justify-between px-4 py-3 text-sm"
                  >
                    <div>
                      <p className="font-medium text-slate-900">{person.name}</p>
                      <p className="text-xs text-slate-500">{person.className}</p>
                    </div>
                    <Badge variant={person.status === "Present" ? "secondary" : "destructive"}>
                      {person.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BellRing className="size-4 text-red-500" />
              Automated Red-Flag Alerts
            </CardTitle>
            <CardDescription>Triggered every Monday (2-week absence rule)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {redFlags.map((item) => (
              <div key={item.name} className="rounded-lg border border-red-100 bg-red-50 p-3">
                <p className="font-medium text-slate-900">{item.name}</p>
                <p className="text-xs text-slate-600">
                  {item.role} · {item.missed}
                </p>
                <p className="text-xs text-red-700">Assigned to {item.owner}</p>
              </div>
            ))}
            <Button className="w-full">
              View Full Follow-up Queue
              <ArrowRight className="size-4" />
            </Button>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="size-4 text-blue-600" />
              Birthday Celebrant Automation
            </CardTitle>
            <CardDescription>Daily scan with automated SMS/WhatsApp delivery</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {birthdays.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-3"
              >
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-xs text-slate-500">{item.contact}</p>
                </div>
                <div className="text-right">
                  <Badge variant="secondary">{item.channel}</Badge>
                  <p className="mt-1 text-xs text-slate-500">{item.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UsersRound className="size-4 text-emerald-600" />
              Role-Based Access
            </CardTitle>
            <CardDescription>Permissions mapped from your proposal</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="rounded-lg border border-slate-200 p-3">
              <p className="font-semibold">Administrator</p>
              <p className="text-slate-600">Manage all classes, edit records, and view analytics.</p>
            </div>
            <div className="rounded-lg border border-slate-200 p-3">
              <p className="font-semibold">Class Facilitator</p>
              <p className="text-slate-600">Mark attendance for assigned classes and services.</p>
            </div>
            <div className="rounded-lg border border-slate-200 p-3">
              <p className="font-semibold">Follow-up Team</p>
              <p className="text-slate-600">Access red-flag absences and close outreach tasks.</p>
            </div>
          </CardContent>
        </Card>
      </section>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock3 className="size-4 text-slate-700" />
            Implementation Roadmap (4 Weeks)
          </CardTitle>
          <CardDescription>Directly aligned with your proposed timeline</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-4">
          <div className="rounded-lg border border-slate-200 p-3">
            <p className="font-semibold">Week 1-2</p>
            <p className="text-sm text-slate-600">Data onboarding for children and facilitators.</p>
          </div>
          <div className="rounded-lg border border-slate-200 p-3">
            <p className="font-semibold">Week 3</p>
            <p className="text-sm text-slate-600">Beta test in both Sunday services.</p>
          </div>
          <div className="rounded-lg border border-slate-200 p-3">
            <p className="font-semibold">Week 4</p>
            <p className="text-sm text-slate-600">Full launch and facilitator training.</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-900 p-3 text-slate-100">
            <p className="font-semibold">Post Launch</p>
            <p className="text-sm text-slate-300">Automate weekly outreach and birthday reports.</p>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
