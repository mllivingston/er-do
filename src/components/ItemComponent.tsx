import { useState } from 'react'
import { supabase } from '../lib/supabase'
import type { Item, Step } from '../types'
import StepComponent from './StepComponent'
import './ItemComponent.css'

interface ItemComponentProps {
  item: Item
  steps: Step[]
  onUpdate: () => void
  onStepsUpdate: () => void
}

function ItemComponent({ item, steps, onUpdate, onStepsUpdate }: ItemComponentProps) {
  const [isEditingTitle, setIsEditingTitle] = useState(false)
  const [editedTitle, setEditedTitle] = useState(item.title)
  const [isEditingDate, setIsEditingDate] = useState(false)
  const [editedDate, setEditedDate] = useState(item.due_date || '')
  const [newStepTitle, setNewStepTitle] = useState('')

  const handleToggleComplete = async () => {
    const { error } = await supabase
      .from('items')
      .update({ is_complete: !item.is_complete })
      .eq('id', item.id)

    if (error) {
      console.error('Error updating item:', error)
      return
    }

    onUpdate()
  }

  const handleTitleSave = async () => {
    if (editedTitle.trim() === '') return

    const { error } = await supabase
      .from('items')
      .update({ title: editedTitle })
      .eq('id', item.id)

    if (error) {
      console.error('Error updating item title:', error)
      return
    }

    setIsEditingTitle(false)
    onUpdate()
  }

  const handleDateSave = async () => {
    const { error } = await supabase
      .from('items')
      .update({ due_date: editedDate || null })
      .eq('id', item.id)

    if (error) {
      console.error('Error updating item date:', error)
      return
    }

    setIsEditingDate(false)
    onUpdate()
  }

  const handleDelete = async () => {
    const hasSteps = steps.length > 0
    if (hasSteps) {
      const confirmed = window.confirm(
        `This will also delete ${steps.length} step${steps.length > 1 ? 's' : ''}. Continue?`
      )
      if (!confirmed) return
    }

    const { error } = await supabase.from('items').delete().eq('id', item.id)

    if (error) {
      console.error('Error deleting item:', error)
      return
    }

    onUpdate()
  }

  const handleCreateStep = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newStepTitle.trim()) return

    const { error } = await supabase.from('steps').insert({
      item_id: item.id,
      title: newStepTitle,
      is_complete: false,
    })

    if (error) {
      console.error('Error creating step:', error)
      return
    }

    setNewStepTitle('')
    onStepsUpdate()
  }

  const itemClass = `item ${item.is_complete ? 'completed' : ''}`

  return (
    <div className={itemClass}>
      <div className="item-main">
        <input
          type="checkbox"
          checked={item.is_complete}
          onChange={handleToggleComplete}
          className="item-checkbox"
        />

        {isEditingTitle ? (
          <input
            type="text"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            onBlur={handleTitleSave}
            onKeyDown={(e) => e.key === 'Enter' && handleTitleSave()}
            autoFocus
            className="item-title-input"
          />
        ) : (
          <span
            className="item-title"
            onClick={() => setIsEditingTitle(true)}
          >
            {item.title}
          </span>
        )}

        {isEditingDate ? (
          <input
            type="date"
            value={editedDate}
            onChange={(e) => setEditedDate(e.target.value)}
            onBlur={handleDateSave}
            autoFocus
            className="item-date-input"
          />
        ) : (
          <span
            className="item-date"
            onClick={() => setIsEditingDate(true)}
          >
            {item.due_date ? new Date(item.due_date).toLocaleDateString() : 'No date'}
          </span>
        )}

        <button onClick={handleDelete} className="delete-button">
          🗑️
        </button>
      </div>

      {steps.length > 0 && (
        <div className="steps-list">
          {steps.map((step) => (
            <StepComponent
              key={step.id}
              step={step}
              onUpdate={onStepsUpdate}
            />
          ))}
        </div>
      )}

      <form onSubmit={handleCreateStep} className="new-step-form">
        <input
          type="text"
          value={newStepTitle}
          onChange={(e) => setNewStepTitle(e.target.value)}
          placeholder="+ Add step..."
          className="new-step-input"
        />
      </form>
    </div>
  )
}

export default ItemComponent
