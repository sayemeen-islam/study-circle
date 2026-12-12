import React from "react";
import { GraduationCap, Users, BookOpen } from "lucide-react";

const Dashboard = () => {
  return (
    <div className="mx-auto max-w-7xl">
      {/* Page Heading */}
      <div className="mb-8">
        <p className="text-sm font-medium text-indigo-600">
          StudyCircle Dashboard
        </p>

        <h1 className="mt-2 text-3xl font-bold text-slate-900">
          Welcome to StudyCircle!
        </h1>

        <p className="mt-2 text-slate-500">
          Manage your study groups and explore learning opportunities.
        </p>
      </div>

      {/* Welcome Card */}
      <div className="overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-700 p-8 shadow-xl">
        <div className="max-w-2xl">
          <div className="mb-5 inline-flex rounded-xl bg-white/20 p-3 text-white">
            <GraduationCap className="h-8 w-8" />
          </div>

          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Learn Together, Grow Together!
          </h2>

          <p className="mt-4 leading-7 text-indigo-100">
            Welcome to your learning dashboard. Connect with other learners,
            explore study groups, and make your learning journey better.
          </p>
        </div>
      </div>

      {/* Information Cards */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <Users className="h-6 w-6" />
          </div>

          <h3 className="text-lg font-bold text-slate-900">My Groups</h3>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Explore and manage the groups you are connected with.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
            <BookOpen className="h-6 w-6" />
          </div>

          <h3 className="text-lg font-bold text-slate-900">Explore Groups</h3>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Discover new study groups and connect with other students.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <GraduationCap className="h-6 w-6" />
          </div>

          <h3 className="text-lg font-bold text-slate-900">StudyCircle</h3>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Learn, collaborate, and grow together with your community.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;