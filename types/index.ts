export interface Slot {
  id: string
  starts_at: string
  created_at: string
  is_available: boolean
}

export interface Booking {
  id: string
  status: string
  slot_id: string
  created_at: string
  patient_name: string
  patient_phone: string
  stripe_session_id: string | null
  slots?: Slot
}
