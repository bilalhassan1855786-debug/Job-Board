'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function PostJob() {
  const router = useRouter()

  const [title, setTitle] = useState('')
  const [company, setCompany] = useState('')
  const [location, setLocation] = useState('')
  const [type, setType] = useState('')
  const [description, setDescription] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newJob = {
      id: Date.now().toString(),
      title,
      company,
      location,
      type,
      posted: 'Just now',
      description,
    }

    const existing = localStorage.getItem('jobs')
    const jobs = existing ? JSON.parse(existing) : []

    jobs.push(newJob)
    localStorage.setItem('jobs', JSON.stringify(jobs))

    router.push('/')
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow w-full max-w-xl space-y-4"
      >
        <h1 className="text-3xl font-bold text-center">Post a Job</h1>

        <input
          placeholder="Job Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-3 border rounded"
          required
        />

        <input
          placeholder="Company Name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="w-full p-3 border rounded"
          required
        />

        <input
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full p-3 border rounded"
          required
        />

        <input
          placeholder="Job Type (Full Time / Part Time)"
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full p-3 border rounded"
          required
        />

        <textarea
          placeholder="Job Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-3 border rounded"
          rows={4}
          required
        />

        <button className="bg-black text-white w-full py-3 rounded">
          Submit Job
        </button>
      </form>
    </main>
  )
}