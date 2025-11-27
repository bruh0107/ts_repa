import { api } from '@/utils'
import type { CreateExample, Example } from '@/types/example'

export const exampleService = {
  getAll: () => api.get<Example[]>('/example').then((res) => res.data),
  getOne: (id: string) => api.get<Example>(`/example/${id}`).then((res) => res.data),
  create: (body: CreateExample) => api.post('/example', body).then((res) => res.data),
}
