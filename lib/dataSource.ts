import 'server-only'
import { createInMemoryDataSource } from '@/lib/data-source'
import { userSeed } from '@/repository/usersSeed'

export const dataSource = createInMemoryDataSource({
  users: { idField: 'id', records: userSeed.map((user) => ({ ...user })) },
})
