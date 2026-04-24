'use client'

import Image from 'next/image'
import { useState } from 'react'

export default function ApplyJob() {
  const [submitted, setSubmitted] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setPreview(url)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <h1 className="text-3xl font-bold text-green-600 text-center">
          ✅ Applied for job. You will be notified soon.
        </h1>
      </div>
    )
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow w-full max-w-xl space-y-4"
      >
        <h1 className="text-2xl font-bold text-center">
          Submit Your CV
        </h1>

        <input
          placeholder="Full Name"
          className="w-full p-3 border rounded"
          required
        />

        <input
          placeholder="Father Name"
          className="w-full p-3 border rounded"
          required
        />

        <input
          placeholder="CNIC Number"
          className="w-full p-3 border rounded"
          required
        />

        <input
          placeholder="Latest Degree"
          className="w-full p-3 border rounded"
          required
        />

        <div>
          <label htmlFor="picture-upload" className="block mb-2 font-semibold">
            Upload Picture
          </label>

          <input
            id="picture-upload"
            type="file"
            accept="image/*"
            onChange={handleImage}
          />

          {preview && (
            <div className="mt-4">
              <Image
                src={preview}
                alt="Preview"
                width={120}
                height={120}
                className="rounded object-cover"
              />
            </div>
          )}
        </div>

        <button className="bg-black text-white w-full py-3 rounded">
          Submit Application
        </button>
      </form>
    </main>
  )
}