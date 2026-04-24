'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { defaultJobs } from './data/jobs'

function timeAgo(time: number) {
  const diff = Math.floor((Date.now() - time) / 60000)
  if (diff < 1) return 'Just now'
  if (diff < 60) return `${diff} minutes ago`
  const hours = Math.floor(diff / 60)
  return `${hours} hours ago`
}

export default function Home() {
  const [jobs, setJobs] = useState<any[]>([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    const stored = localStorage.getItem('jobs')
    const localJobs = stored ? JSON.parse(stored) : []
    setJobs([...defaultJobs, ...localJobs])
  }, [])

  const filtered = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center mb-6">Job Board</h1>

      <input
        placeholder="Search jobs..."
        onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-xl mx-auto block p-3 border rounded mb-8"
      />

      <div className="grid gap-6 max-w-3xl mx-auto">
        {filtered.map((job) => (
          <Link
            key={job.id}
            href={`/jobs/${job.id}`}
            className="bg-white p-6 rounded-xl shadow"
          >
            <h2 className="text-2xl font-semibold">{job.title}</h2>
            <p>{job.company}</p>
            <p className="text-gray-500">{job.location}</p>
            <p className="text-sm text-gray-400">
              {timeAgo(job.postedTime)}
            </p>
          </Link>
        ))}
      </div>
    </main>
  )
}