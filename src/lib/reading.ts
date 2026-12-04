import type { Book, Spark } from '../types'

// Reserved tags keep the existing cloud schema compatible.
const PREFIX = '__nook:'
export const PAUSED = `${PREFIX}paused`
export const FOCUS = `${PREFIX}focus:`
const REASON = `${PREFIX}pause-reason:`
export type ReadingStatus = Book['status'] | 'paused'
export function readingStatus(book: Book): ReadingStatus {
  return book.status === 'reading' && book.tags.includes(PAUSED) ? 'paused' : book.status
}
export function pauseReason(book: Book) {
  return book.tags.find(tag => tag.startsWith(REASON))?.slice(REASON.length) ?? ''
}
export function withReadingStatus(book: Book, status: ReadingStatus, reason = ''): Book {
  const tags = book.tags.filter(tag => tag !== PAUSED && !tag.startsWith(REASON) && (status === 'reading' || !tag.startsWith(FOCUS)))
  if (status === 'paused') tags.push(PAUSED, `${REASON}${reason.trim()}`)
  return { ...book, status: status === 'paused' ? 'reading' : status, tags,
    finished_at: status === 'done' ? book.finished_at ?? new Date().toISOString() : undefined,
    progress: status === 'done' ? 100 : book.progress, updated_at: new Date().toISOString() }
}
export function focusedBook(books: Book[]) {
  return books.filter(book => readingStatus(book) === 'reading' && book.tags.some(tag => tag.startsWith(FOCUS)))
    .sort((a, b) => (b.tags.find(t => t.startsWith(FOCUS)) ?? '').localeCompare(a.tags.find(t => t.startsWith(FOCUS)) ?? ''))[0]
}
export const STATUS_LABEL: Record<ReadingStatus, string> = { want: '想读', reading: '在读', paused: '暂放', done: '已读' }
export function isDevMemo(spark: Spark) { return !spark.book_id }
