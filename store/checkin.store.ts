import { create } from 'zustand'
import { CheckinStatus, checkinService } from '@/services/checkin.service'

interface CheckinState {
  status: CheckinStatus | null
  isLoading: boolean
  load: () => Promise<void>
  setStatus: (status: CheckinStatus) => void
}

export const useCheckinStore = create<CheckinState>((set) => ({
  status: null,
  isLoading: false,

  load: async () => {
    set({ isLoading: true })
    try {
      const status = await checkinService.meuEvento()
      set({ status })
    } finally {
      set({ isLoading: false })
    }
  },

  setStatus: (status) => set({ status }),
}))
