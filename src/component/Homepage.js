import React from "react";
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Welcome to Job Portal</h1>
      <p className="mb-4">You can add a job or view job details.</p>

      <div className="flex gap-4">
        <Link
          to="/jobform"
          className="px-4 py-2 bg-blue-500 text-white rounded-lg"
        >
          Add Job
        </Link>
        <Link
          to="/jobdetails"
          className="px-4 py-2 bg-green-500 text-white rounded-lg"
        >
          View Jobs
        </Link>
      </div>
    </div>
  );
}
