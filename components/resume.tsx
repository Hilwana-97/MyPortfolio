"use client"

import type React from "react"

import { useState } from "react"
import { Download, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Resume({
  resume,
  onUpload,
}: {
  resume: string | null
  onUpload: (file: File) => void
}) {
  const [isDragging, setIsDragging] = useState(false)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const files = e.dataTransfer.files
    if (files.length > 0) {
      onUpload(files[0])
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      onUpload(e.target.files[0])
    }
  }

  return (
    <section id="resume" className="py-20 bg-card border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-foreground mb-12">Resume</h2>

        {!resume ? (
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
              isDragging ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
            }`}
          >
            <Upload size={48} className="mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold text-foreground mb-2">Upload Your Resume</h3>
            <p className="text-muted-foreground mb-4">Drag and drop your PDF or click to browse</p>
            <label>
              <input type="file" accept=".pdf,.doc,.docx" onChange={handleFileInput} className="hidden" />
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Choose File</Button>
            </label>
          </div>
        ) : (
          <div className="bg-background rounded-lg border border-border p-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-foreground">Resume Uploaded</h3>
              <Button
                onClick={() => (document.querySelector('input[type="file"]') as HTMLInputElement)?.click()}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <Upload size={16} className="mr-2" /> Replace
              </Button>
            </div>
            <a
              href={resume}
              download="resume.pdf"
              className="flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors"
            >
              <Download size={20} /> Download Resume
            </a>
            <label className="hidden">
              <input type="file" accept=".pdf,.doc,.docx" onChange={handleFileInput} />
            </label>
          </div>
        )}
      </div>
    </section>
  )
}
