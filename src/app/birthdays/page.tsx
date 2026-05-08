import { CalendarDays, MessageSquareText } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const celebrants = [
  { name: "Goodness U.", dob: "2015-05-08", recipient: "Mrs U. (Parent)", channel: "WhatsApp" },
  { name: "Sis. Esther", dob: "1992-05-08", recipient: "Direct", channel: "SMS" },
  { name: "Praise N.", dob: "2014-05-08", recipient: "Mr N. (Parent)", channel: "WhatsApp" },
];

export default function BirthdaysPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <section>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Birthdays</h1>
        <p className="text-sm text-slate-600">Daily celebrants and automated message delivery queue.</p>
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarDays className="size-4 text-blue-600" />
              Today&apos;s Celebrants
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold text-slate-900">{celebrants.length}</p>
            <p className="text-xs text-slate-500">Auto-scan completed at 08:00 AM</p>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquareText className="size-4 text-emerald-600" />
              Message Queue
            </CardTitle>
            <CardDescription>Pre-configured SMS/WhatsApp greetings for celebrants.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {celebrants.map((person) => (
              <div
                key={person.name}
                className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-3"
              >
                <div>
                  <p className="font-medium text-slate-900">{person.name}</p>
                  <p className="text-xs text-slate-500">
                    DOB: {person.dob} · Recipient: {person.recipient}
                  </p>
                </div>
                <Badge variant="secondary">{person.channel}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
