"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

interface Project {
  id?: number
  title: string
  description: string
  technologies: string[]
  projectLink: string
  thumbnail: string
}

export default function ProjectForm({
  onSubmit,
  onCancel,
  initialData,
}: {
  onSubmit: (project: any) => void
  onCancel: () => void
  initialData?: Project | null
}) {
  const [formData, setFormData] = useState<Project>(
    initialData || {
      title: "",
      description: "",
      technologies: [],
      projectLink: "",
      thumbnail: "",
    },
  )
  const [techInput, setTechInput] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const addTechnology = () => {
    if (techInput.trim()) {
      setFormData((prev) => ({
        ...prev,
        technologies: [...prev.technologies, techInput.trim()],
      }))
      setTechInput("")
    }
  }

  const removeTechnology = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      technologies: prev.technologies.filter((_, i) => i !== index),
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
    setFormData({
      title: "",
      description: "",
      technologies: [],
      projectLink: "",
      thumbnail: "",
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-foreground font-medium mb-2">Project Title</label>
        <Input
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter project title"
          required
          className="w-full"
        />
      </div>

      <div>
        <label className="block text-foreground font-medium mb-2">Description</label>
        <Textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe your project"
          required
          className="w-full"
        />
      </div>

      <div>
        <label className="block text-foreground font-medium mb-2">Thumbnail Image URL</label>
        <Input
          name="thumbnail"
          value={formData.thumbnail}
          onChange={handleChange}
          placeholder="https://example.com/image.jpg"
          className="w-full"
        />
      </div>

      <div>
        <label className="block text-foreground font-medium mb-2">Project Link</label>
        <Input
          name="projectLink"
          value={formData.projectLink}
          onChange={handleChange}
          placeholder="https://example.com"
          className="w-full"
        />
      </div>

      <div>
        <label className="block text-foreground font-medium mb-2">Technologies</label>
        <div className="flex gap-2 mb-2">
          <Input
            value={techInput}
            onChange={(e) => setTechInput(e.target.value)}
            placeholder="Enter technology (e.g., React, TypeScript)"
            className="flex-1"
          />
          <Button
            type="button"
            onClick={addTechnology}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Add
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {formData.technologies.map((tech, idx) => (
            <div
              key={idx}
              className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full flex items-center gap-2"
            >
              <span>{tech}</span>
              <button
                type="button"
                onClick={() => removeTechnology(idx)}
                className="text-secondary-foreground hover:text-destructive"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90">
          {initialData ? "Update Project" : "Add Project"}
        </Button>
        <Button type="button" onClick={onCancel} variant="outline">
          Cancel
        </Button>
      </div>
    </form>
  )
}
