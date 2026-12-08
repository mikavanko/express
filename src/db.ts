import { 
  type Task, 
  type CreateTaskRequest,
  type UpdateTaskRequest,
 } from './types.js'

const tasks: Task[] = []
let idCounter = 1

const create = (body: CreateTaskRequest): Task => {
  const task = {
    id: idCounter,
    text: body.text,
    done: false,
  }

  idCounter += 1

  tasks.push(task)

  return task
}

const read = () => {
  return tasks
}

const update = (id: number | string, body: UpdateTaskRequest): Task | null => {
  const task = tasks.find((t) => t.id === +id)

  if(task) {
    task.text = body.text
    task.done = body.done

    return task
  }

  return null
}

const deleteTask = (id: number | string): void => {
  const index = tasks.findIndex((t) => t.id === +id)

  if(index >= 0) {
    tasks.splice(index, 1)
  }
}

export default {
  create,
  read,
  update,
  deleteTask,
}