'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { defaultJobs } from '../../data/jobs'

export default function JobDetail() {
  const params = useParams()
  const router = useRouter()
  const [job, setJob] = useState<any>(null)

  useEffect(() => {
    const stored = localStorage.getItem('jobs')
    const localJobs = stored ? JSON.parse(stored) : []

    // 🔥 merge default + local
    const allJobs = [...defaultJobs, ...localJobs]

    const found = allJobs.find((j: any) => j.id === params.id)
    setJob(found)
  }, [params.id])

  if (!job) return <p className="p-8">Loading job...</p>

  return (
    <main className="min-h-screen bg-gray-100 p-8 flex justify-center">
      <div className="bg-white p-8 rounded-xl shadow max-w-2xl w-full space-y-4">
        <h1 className="text-3xl font-bold">{job.title}</h1>

        <p><strong>Company:</strong> {job.company}</p>
        <p><strong>Location:</strong> {job.location}</p>
        <p><strong>Type:</strong> {job.type}</p>

        <hr />

        <p>{job.description}</p>

        <button
          onClick={() => router.push(`/apply/${job.id}`)}
          className="bg-black text-white px-6 py-2 rounded mt-4"
        >
          Apply Now
        </button>
      </div>
    </main>
  )
}