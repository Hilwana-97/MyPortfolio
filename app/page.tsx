"use client"

import { useState } from "react"
import Header from "@/components/header"
import Hero from "@/components/hero"
import Projects from "@/components/projects"
import Resume from "@/components/resume"
import Contact from "@/components/contact"

export default function Home() {
  const [projects, setProjects] = useState([])
  const [resume, setResume] = useState<string | null>(null)

  const addProject = (project: any) => {
    setProjects([...projects, { ...project, id: Date.now() }])
  }

  const updateProject = (id: number, updatedProject: any) => {
    setProjects(projects.map((p) => (p.id === id ? { ...updatedProject, id } : p)))
  }

  const deleteProject = (id: number) => {
    setProjects(projects.filter((p) => p.id !== id))
  }

  const handleResumeUpload = (file: File) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      setResume(e.target?.result as string)
    }
    reader.readAsDataURL(file)
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Projects
        projects={projects}
        onAddProject={addProject}
        onUpdateProject={updateProject}
        onDeleteProject={deleteProject}
      />
      <Resume resume={resume} onUpload={handleResumeUpload} />
      <Contact />
    </main>
  )
}
