import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import ts from 'typescript'
const storage = new Map()
globalThis.localStorage = { getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, String(value)), removeItem: key => storage.delete(key) }
globalThis.window = new EventTarget()
const remote = { books: [], review_layers: [], quotes: [], sparks: [] }
let failure = false
let onSelect
const mock = {
  from(table) {
    return {
      async upsert(row) {
        if (failure) return { error: new Error('offline') }
        const rows = Array.isArray(row) ? row : [row]
        for (const item of rows) remote[table] = [...remote[table].filter(r => r.id !== item.id), structuredClone(item)]
        return { error: null }
      },
      delete() { return { async eq(field, id) {
        if (failure) return { error: new Error('offline') }
        remote[table] = remote[table].filter(r => r[field] !== id)
        return { error: null }
      } } },
      select() { return { async eq(field, id) {
        if (failure) return { error: new Error('offline') }
        const data = structuredClone(remote[table].filter(r => r[field] === id))
        if (table === 'books' && onSelect) { const action = onSelect; onSelect = null; action() }
        return { data, error: null }
      } } },
    }
  },
}
globalThis.__supabaseMock = mock
function moduleFrom(source) {
  const code = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext } }).outputText
  return import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`)
}
const reading = await moduleFrom(readFileSync(new URL('../src/lib/reading.ts', import.meta.url), 'utf8'))
let source = readFileSync(new URL('../src/lib/localStore.ts', import.meta.url), 'utf8')
source = source.replace(/import .* from '\.\/supabase'/, 'const hasSupabaseConfig = true; const supabase = globalThis.__supabaseMock')
source = source.replace("import.meta.env.VITE_DEV_MODE === 'true'", 'false')
const store = await moduleFrom(source)
const book = { id: 'book-1', user_id: 'user-a', title: 'Test', author: 'Author', status: 'reading', tags: [], current_page: 20, total_pages: 100, progress: 20, created_at: '2026-01-01', updated_at: '2026-01-01' }
const paused = reading.withReadingStatus({ ...book, tags: [reading.FOCUS + '2026-12-04'] }, 'paused', '稍后继续')
assert.equal(reading.readingStatus(paused), 'paused')
assert.equal(reading.pauseReason(paused), '稍后继续')
assert.equal(paused.current_page, 20)
assert.equal(reading.focusedBook([paused]), undefined)
assert.equal(reading.readingStatus(reading.withReadingStatus(paused, 'reading')), 'reading')
assert.equal(reading.isDevMemo({ book_id: book.id }), false)
console.log('PASS pause/resume keeps progress, clears focus and separates dev memos')
store.setActiveLibraryUser('user-a')
failure = true
store.saveBook(book)
await assert.rejects(store.syncCloudLibrary('user-a'))
assert.equal(store.getSyncState().pending, 1)
assert.equal(store.getBooks()[0].title, 'Test')
console.log('PASS upload failure preserves local data and durable queue')
failure = false
await store.syncCloudLibrary('user-a')
assert.equal(store.getSyncState().pending, 0)
assert.equal(remote.books[0].title, 'Test')
const reloaded = await moduleFrom(source + '\n// simulate app reload')
assert.equal(reloaded.getBooks()[0].title, 'Test')
console.log('PASS retry uploads pending data and cache survives reload')
failure = true
store.deleteBook(book.id)
await assert.rejects(store.syncCloudLibrary('user-a'))
assert.equal(store.getBooks().length, 0)
failure = false
await store.syncCloudLibrary('user-a')
assert.equal(remote.books.length, 0)
// Old cache on an upgraded second device must not be uploaded wholesale.
localStorage.setItem('shufang_books:user-a', JSON.stringify([book]))
await store.syncCloudLibrary('user-a')
assert.equal(store.getBooks().length, 0)
assert.equal(remote.books.length, 0)
console.log('PASS offline deletion retries and stale cache cannot resurrect it')
store.saveBook(book)
await store.syncCloudLibrary('user-a')
onSelect = () => store.saveBook({ ...book, title: 'Edited while fetching', updated_at: '2026-12-04' })
await store.syncCloudLibrary('user-a')
assert.equal(store.getBooks()[0].title, 'Edited while fetching')
assert.equal(remote.books[0].title, 'Edited while fetching')
console.log('PASS edits during cloud fetch stay visible and upload afterward')
failure = true
store.saveBook({ ...book, title: 'Unsynced A' })
await assert.rejects(store.syncCloudLibrary('user-a'))
store.setActiveLibraryUser('user-b')
assert.equal(store.getBooks().length, 0)
assert.equal(store.getSyncState().pending, 0)
store.setActiveLibraryUser('user-a')
assert.equal(store.getSyncState().pending, 1)
assert.equal(store.getBooks()[0].title, 'Unsynced A')
console.log('PASS pending edits and libraries are isolated by account')
