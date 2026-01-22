import { useState } from 'react'
import { supabase } from '../lib/supabase'
import type { Step } from '../types'
import './StepComponent.css'

interface StepComponentProps {
  step: Step
  onUpdate: () => void
}

function StepComponent({ step, onUpdate }: StepComponentProps) {
  const [isEditingTitle, setIsEditingTitle] = useState(false)
  const [editedTitle, setEditedTitle] = useState(step.title)
  const [isEditingDescription, setIsEditingDescription] = useState(false)
  const [editedDescription, setEditedDescription] = useState(step.description || '')
  const [isEditingDate, setIsEditingDate] = useState(false)
  const [editedDate, setEditedDate] = useState(step.due_date || '')

  const handleToggleComplete = async () => {
    const { error } = await supabase
      .from('steps')
      .update({ is_complete: !step.is_complete })
      .eq('id', step.id)

    if (error) {
      console.error('Error updating step:', error)
      return
    }

    onUpdate()
  }

  const handleTitleSave = async () => {
    if (editedTitle.trim() === '') return

    const { error } = await supabase
      .from('steps')
      .update({ title: editedTitle })
      .eq('id', step.id)

    if (error) {
      console.error('Error updating step title:', error)
      return
    }

    setIsEditingTitle(false)
    onUpdate()
  }

  const handleDescriptionSave = async () => {
    const { error } = await supabase
      .from('steps')
      .update({ description: editedDescription || null })
      .eq('id', step.id)

    if (error) {
      console.error('Error updating step description:', error)
      return
    }

    setIsEditingDescription(false)
    onUpdate()
  }

  const handleDateSave = async () => {
    const { error } = await supabase
      .from('steps')
      .update({ due_date: editedDate || null })
      .eq('id', step.id)

    if (error) {
      console.error('Error updating step date:', error)
      return
    }

    setIsEditingDate(false)
    onUpdate()
  }

  const handleDelete = async () => {
    const { error } = await supabase.from('steps').delete().eq('id', step.id)

    if (error) {
      console.error('Error deleting step:', error)
      return
    }

    onUpdate()
  }

  const stepClass = `step ${step.is_complete ? 'completed' : ''}`

  return (
    <div className={stepClass}>
      <div className="step-main">
        <input
          type="checkbox"
          checked={step.is_complete}
          onChange={handleToggleComplete}
          className="step-checkbox"
        />

        <div className="step-content">
          {isEditingTitle ? (
            <input
              type="text"
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
              onBlur={handleTitleSave}
              onKeyDown={(e) => e.key === 'Enter' && handleTitleSave()}
              autoFocus
              className="step-title-input"
            />
          ) : (
            <span
              className="step-title"
              onClick={() => setIsEditingTitle(true)}
            >
              {step.title}
            </span>
          )}

          {isEditingDescription ? (
            <input
              type="text"
              value={editedDescription}
              onChange={(e) => setEditedDescription(e.target.value)}
              onBlur={handleDescriptionSave}
              onKeyDown={(e) => e.key === 'Enter' && handleDescriptionSave()}
              autoFocus
              className="step-description-input"
            />
          ) : (
            <span
              className="step-description"
              onClick={() => setIsEditingDescription(true)}
            >
              {step.description || 'Add description...'}
            </span>
          )}
        </div>

        {isEditingDate ? (
          <input
            type="date"
            value={editedDate}
            onChange={(e) => setEditedDate(e.target.value)}
            onBlur={handleDateSave}
            autoFocus
            className="step-date-input"
          />
        ) : (
          <span
            className="step-date"
            onClick={() => setIsEditingDate(true)}
          >
            {step.due_date ? new Date(step.due_date).toLocaleDateString() : 'No date'}
          </span>
        )}

        <button onClick={handleDelete} className="delete-button">
          🗑️
        </button>
      </div>
    </div>
  )
}

export default StepComponent
