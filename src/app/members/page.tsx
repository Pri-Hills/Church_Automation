"use client";

import { FormEvent, useState } from "react";
import { Search, X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useMembers } from "@/context/members-context";
import { roleOptions, type MemberRole } from "@/lib/member-data";

export default function MembersPage() {
  const { members, addMember, isLoading } = useMembers();
  const [isAddMemberOpen, setIsAddMemberOpen] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [name, setName] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [className, setClassName] = useState("");
  const [role, setRole] = useState<MemberRole>("Member");
  const pageSize = 5;

  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !dateOfBirth) return;

    setIsSubmitting(true);
    try {
      await addMember({
        name: name.trim(),
        dateOfBirth,
        role,
        className: className.trim() || "Unassigned",
      });
      setName("");
      setDateOfBirth("");
      setClassName("");
      setRole("Member");
      setIsAddMemberOpen(false);
      setCurrentPage(1);
    } finally {
      setIsSubmitting(false);
    }
  };

  const onSearch = () => {
    setSearchQuery(searchInput.trim());
    setCurrentPage(1);
  };

  const filteredMembers = members.filter((member) =>
    member.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const totalPages = Math.max(1, Math.ceil(filteredMembers.length / pageSize));
  const clampedPage = Math.min(currentPage, totalPages);
  const paginatedMembers = filteredMembers.slice((clampedPage - 1) * pageSize, clampedPage * pageSize);

  const roleCount = roleOptions.reduce<Record<MemberRole, number>>(
    (acc, roleName) => {
      acc[roleName] = members.filter((member) => member.role === roleName).length;
      return acc;
    },
    {
      Member: 0,
      Administrator: 0,
      "Class Facilitator": 0,
      "Follow-up Team": 0,
    },
  );

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <section className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Members</h1>
          <p className="text-sm text-slate-600">Add and manage children, facilitators, and leadership roles.</p>
        </div>
        <Button onClick={() => setIsAddMemberOpen(true)}>Add Member</Button>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <Card className="xl:col-span-1">
          <CardHeader className="pb-2">
            <CardDescription>Total Members</CardDescription>
            <CardTitle className="text-3xl">{members.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card className="xl:col-span-1">
          <CardHeader className="pb-2">
            <CardDescription>Members</CardDescription>
            <CardTitle className="text-3xl">{roleCount.Member}</CardTitle>
          </CardHeader>
        </Card>
        <Card className="xl:col-span-1">
          <CardHeader className="pb-2">
            <CardDescription>Administrators</CardDescription>
            <CardTitle className="text-3xl">{roleCount.Administrator}</CardTitle>
          </CardHeader>
        </Card>
        <Card className="xl:col-span-1">
          <CardHeader className="pb-2">
            <CardDescription>Class Facilitators</CardDescription>
            <CardTitle className="text-3xl">{roleCount["Class Facilitator"]}</CardTitle>
          </CardHeader>
        </Card>
        <Card className="xl:col-span-1">
          <CardHeader className="pb-2">
            <CardDescription>Follow-up Team</CardDescription>
            <CardTitle className="text-3xl">{roleCount["Follow-up Team"]}</CardTitle>
          </CardHeader>
        </Card>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>All Members</CardTitle>
          <CardDescription>
            View all profiles, roles, and birthdays. Use search to quickly find a name.
          </CardDescription>
          {isLoading && <p className="text-xs text-slate-500">Loading members from Supabase...</p>}
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search by name"
              className="h-10 flex-1 rounded-md border border-slate-300 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-blue-300"
            />
            <Button onClick={onSearch}>
              <Search className="size-4" />
              Search
            </Button>
          </div>

          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 text-left text-slate-600">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Date of Birth</th>
                  <th className="px-4 py-3">Role</th>
                </tr>
              </thead>
              <tbody>
                {paginatedMembers.length > 0 ? (
                  paginatedMembers.map((member) => (
                    <tr key={member.id} className="border-t border-slate-200">
                      <td className="px-4 py-3 font-medium text-slate-900">{member.name}</td>
                      <td className="px-4 py-3 text-slate-700">{member.dateOfBirth}</td>
                      <td className="px-4 py-3">
                        <Badge variant="secondary">{member.role}</Badge>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr className="border-t border-slate-200">
                    <td colSpan={3} className="px-4 py-6 text-center text-slate-500">
                      No member found for &quot;{searchQuery}&quot;.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-xs text-slate-500">
              Page {clampedPage} of {totalPages}
            </p>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                disabled={clampedPage === 1}
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                disabled={clampedPage === totalPages}
              >
                Next
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {isAddMemberOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <Card className="w-full max-w-lg">
            <CardHeader className="flex-row items-start justify-between">
              <div>
                <CardTitle>Add Member</CardTitle>
                <CardDescription>Capture profile details and assign a role.</CardDescription>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setIsAddMemberOpen(false)}>
                <X className="size-4" />
              </Button>
            </CardHeader>
            <CardContent>
              <form className="space-y-4" onSubmit={onSubmit}>
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-sm font-medium text-slate-700">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Enter full name"
                    className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-blue-300"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="dob" className="text-sm font-medium text-slate-700">
                    Date of Birth
                  </label>
                  <input
                    id="dob"
                    type="date"
                    value={dateOfBirth}
                    onChange={(event) => setDateOfBirth(event.target.value)}
                    className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-blue-300"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="member-class" className="text-sm font-medium text-slate-700">
                    Class
                  </label>
                  <input
                    id="member-class"
                    type="text"
                    value={className}
                    onChange={(event) => setClassName(event.target.value)}
                    placeholder="e.g. Class 2"
                    className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-blue-300"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="role" className="text-sm font-medium text-slate-700">
                    Role
                  </label>
                  <select
                    id="role"
                    value={role}
                    onChange={(event) => setRole(event.target.value as MemberRole)}
                    className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-blue-300"
                  >
                    {roleOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setIsAddMemberOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Saving..." : "Add Member"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </main>
  );
}
