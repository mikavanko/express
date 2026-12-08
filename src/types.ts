export type Task = {
  id: number
  text: string
  done: boolean
}

export type CreateTaskRequest = {
  text: string
}

export type UpdateTaskRequest = {
  text: string
  done: boolean
}