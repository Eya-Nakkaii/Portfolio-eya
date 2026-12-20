import { useContext } from 'react'
import { ProjectDialogContext } from './projectDialogContextObject'

export function useProjectDialog() {
  return useContext(ProjectDialogContext)
}
