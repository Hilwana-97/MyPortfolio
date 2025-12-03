"use client"

import { useState } from "react"
import ProjectCard from "@/components/project-card"
import ProjectForm from "@/components/project-form"
import { Button } from "@/components/ui/button"

interface Project {
  id: number
  title: string
  description: string
  technologies: string[]
  projectLink: string
  thumbnail: string
}

export default function Projects({
  projects,
  onAddProject,
  onUpdateProject,
  onDeleteProject,
}: {
  projects: Project[]
  onAddProject: (project: any) => void
  onUpdateProject: (id: number, project: any) => void
  onDeleteProject: (id: number) => void
}) {
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editingProject, setEditingProject] = useState<Project | null>(null)

  const handleSubmit = (project: any) => {
    if (editingId) {
      onUpdateProject(editingId, project)
      setEditingId(null)
      setEditingProject(null)
    } else {
      onAddProject(project)
    }
    setShowForm(false)
  }

  const handleEdit = (project: Project) => {
    setEditingProject(project)
    setEditingId(project.id)
    setShowForm(true)
  }

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-foreground mb-12">My Projects</h2>

        {!showForm && (
          <Button
            onClick={() => {
              setShowForm(true)
              setEditingId(null)
              setEditingProject(null)
            }}
            className="mb-8 bg-primary text-primary-foreground hover:bg-primary/90"
          >
            + Add New Project
          </Button>
        )}

        {showForm && (
          <div className="mb-12 p-6 bg-card rounded-lg border border-border">
            <ProjectForm
              onSubmit={handleSubmit}
              onCancel={() => {
                setShowForm(false)
                setEditingId(null)
                setEditingProject(null)
              }}
              initialData={editingProject}
            />
          </div>
        )}

        {projects.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No projects yet. Add your first project to get started!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} onEdit={handleEdit} onDelete={onDeleteProject} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
