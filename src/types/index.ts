export type Bucket = 'kids' | 'me' | 'family'

export interface Item {
  id: string
  bucket: Bucket
  title: string
  due_date: string | null
  is_complete: boolean
  created_at: string
}

export interface Step {
  id: string
  item_id: string
  title: string
  description: string | null
  due_date: string | null
  is_complete: boolean
  created_at: string
}
