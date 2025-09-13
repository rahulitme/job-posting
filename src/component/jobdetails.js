import React from "react";

export default function JobDetails() {
  // Dummy jobs
  const jobs = [
    { id: 1, title: "Frontend Developer", company: "Google" },
    { id: 2, title: "Backend Developer", company: "Amazon" },
    { id: 3, title: "Fullstack Developer", company: "Microsoft" },
  ];

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Job Listings</h2>
      <ul className="space-y-3">
        {jobs.map((job) => (
          <li
            key={job.id}
            className="border p-4 rounded shadow-sm hover:shadow-md"
          >
            <h3 className="font-semibold">{job.title}</h3>
            <p className="text-gray-600">{job.company}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
