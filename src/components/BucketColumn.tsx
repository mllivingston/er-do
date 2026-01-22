import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { Bucket, Item, Step } from '../types'
import ItemComponent from './ItemComponent'
import './BucketColumn.css'

interface BucketColumnProps {
  bucket: Bucket
}

function BucketColumn({ bucket }: BucketColumnProps) {
  const [items, setItems] = useState<Item[]>([])
  const [steps, setSteps] = useState<Record<string, Step[]>>({})
  const [newItemTitle, setNewItemTitle] = useState('')

  const bucketLabels: Record<Bucket, string> = {
    kids: 'Kids',
    me: 'Me',
    family: 'Entire Family',
  }

  const fetchItems = async () => {
    const { data, error } = await supabase
      .from('items')
      .select('*')
      .eq('bucket', bucket)
      .order('is_complete', { ascending: true })
      .order('due_date', { ascending: true, nullsFirst: false })

    if (error) {
      console.error('Error fetching items:', error)
      return
    }

    setItems(data || [])
  }

  const fetchSteps = async () => {
    const { data, error } = await supabase
      .from('steps')
      .select('*')
      .in(
        'item_id',
        items.map((item) => item.id)
      )
      .order('is_complete', { ascending: true })
      .order('due_date', { ascending: true, nullsFirst: false })

    if (error) {
      console.error('Error fetching steps:', error)
      return
    }

    const stepsByItem: Record<string, Step[]> = {}
    data?.forEach((step) => {
      if (!stepsByItem[step.item_id]) {
        stepsByItem[step.item_id] = []
      }
      stepsByItem[step.item_id].push(step)
    })

    setSteps(stepsByItem)
  }

  useEffect(() => {
    fetchItems()
  }, [bucket])

  useEffect(() => {
    if (items.length > 0) {
      fetchSteps()
    }
  }, [items])

  const handleCreateItem = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newItemTitle.trim()) return

    const { error } = await supabase.from('items').insert({
      bucket,
      title: newItemTitle,
      is_complete: false,
    })

    if (error) {
      console.error('Error creating item:', error)
      return
    }

    setNewItemTitle('')
    fetchItems()
  }

  const handleItemUpdate = () => {
    fetchItems()
  }

  const handleStepsUpdate = () => {
    fetchSteps()
  }

  return (
    <div className="bucket-column">
      <h2>{bucketLabels[bucket]}</h2>

      <form onSubmit={handleCreateItem} className="new-item-form">
        <input
          type="text"
          value={newItemTitle}
          onChange={(e) => setNewItemTitle(e.target.value)}
          placeholder="Add new item..."
          className="new-item-input"
        />
      </form>

      <div className="items-list">
        {items.map((item) => (
          <ItemComponent
            key={item.id}
            item={item}
            steps={steps[item.id] || []}
            onUpdate={handleItemUpdate}
            onStepsUpdate={handleStepsUpdate}
          />
        ))}
      </div>
    </div>
  )
}

export default BucketColumn
