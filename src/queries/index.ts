import { defineMutation, defineQuery, useMutation, useQuery, useQueryCache } from '@pinia/colada'
import { exampleService } from '@/services/example.ts'
import { useRoute } from 'vue-router'

export const EXAMPLE_QUERY_KEYS = {
  all: ['examples'] as const,
  one: (id: string) => [...EXAMPLE_QUERY_KEYS.all, id] as const,
}

export const useExamples = defineQuery({
  key: EXAMPLE_QUERY_KEYS.all,
  query: exampleService.getAll,
})

export const useOneExample = defineQuery(() => {
  const route = useRoute()

  return useQuery({
    key: () => EXAMPLE_QUERY_KEYS.one(String(route.params.id)),
    query: () => exampleService.getOne(String(route.params.id)),
  })
})

export const useCreateExample = defineMutation(() => {
  const queryCache = useQueryCache()

  return useMutation({
    mutation: exampleService.create,
    onSuccess() {
      queryCache.invalidateQueries({ key: EXAMPLE_QUERY_KEYS.all })
    },
  })
})
