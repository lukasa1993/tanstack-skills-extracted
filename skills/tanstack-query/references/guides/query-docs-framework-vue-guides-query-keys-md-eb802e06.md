# Query Keys

<a id="source-query-docs-framework-vue-guides-query-keys-md"></a>

Release-matched documentation · `@tanstack/vue-query@5.108.11`.

[Topic index](../framework-vue.md) · [Source provenance](../SOURCES.md)

[//]: # 'Example5'

```ts
import type { Ref } from 'vue'

function useTodos(todoId: Ref<string>) {
  const queryKey = ['todos', todoId] as const
  return useQuery({
    queryKey,
    queryFn: ({ queryKey: [, id] }) => fetchTodoById(id),
  })
}
```

[//]: # 'Example5'
