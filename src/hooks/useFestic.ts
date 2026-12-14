import { useContext } from 'react'
import { FesticContext } from '@/context/FesticContext'

export function useFestic() {
  const ctx = useContext(FesticContext)
  if (!ctx) {
    throw new Error('useFestic must be used inside FesticProvider')
  }
  return ctx
}
