import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getBooks, getReviewLayers, saveBook } from '../lib/localStore'
import { FOCUS, focusedBook, readingStatus } from '../lib/reading'
import { useLibrary } from '../hooks/useLibrary'

export default function Home() {
  useLibrary()
  const books = getBooks()
  const selected = focusedBook(books)
  const reading = books.filter(book => readingStatus(book) === 'reading')
  const [choosing, setChoosing] = useState(false)
  function choose(id: string) {
    const stamp = new Date().toISOString()
    books.forEach(book => {
      const tags = book.tags.filter(tag => !tag.startsWith(FOCUS))
      if (book.id === id) tags.push(`${FOCUS}${stamp}`)
      if (tags.join() !== book.tags.join()) saveBook({ ...book, tags, updated_at: stamp })
    })
    setChoosing(false)
  }
  return <div className="page-frame">
    <header className="mb-6 flex items-center justify-between"><h1 className="serif-title page-title">聚焦</h1>
      <button className="ghost-button rounded-lg px-4 py-2" onClick={() => setChoosing(!choosing)}>切换书籍</button></header>
    {(choosing || !selected) && <section className="warm-card mb-5 rounded-lg p-5">
      <h2 className="serif-title text-xl">选择一本正在读的书</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">{reading.map(book => <button key={book.id} onClick={() => choose(book.id)} className="field rounded-lg p-4 text-left">{book.title}<span className="ml-3 text-sm text-[#746E62]">{book.author}</span></button>)}</div>
      <Link className="mt-4 inline-block text-[#3E684D]" to="/shelf/books?add=1">＋ 添加书籍</Link>
    </section>}
    {selected && <section className="warm-card rounded-lg p-5 md:p-8">
      <p className="mb-3 text-sm text-[#3E684D]">当前聚焦</p>
      <Link to={`/book/${selected.id}`} className="serif-title text-3xl">{selected.title}</Link>
      <p className="mt-3 text-[#746E62]">{selected.author}</p>
      <p className="mt-4 text-sm">{selected.current_page ?? 0} / {selected.total_pages ?? '—'} 页 · {selected.progress ?? 0}%</p>
      <div className="mt-2 h-1 rounded bg-black/10"><div className="h-1 rounded bg-[#3E684D]" style={{width: `${selected.progress ?? 0}%`}} /></div>
      <div className="mt-6 grid grid-cols-2 gap-3">
        <Link to={`/book/${selected.id}?tab=reviews&new=1`} className="ink-button rounded-lg p-4 text-center">写想法</Link>
        <Link to={`/book/${selected.id}?tab=quotes&new=1`} className="ghost-button rounded-lg p-4 text-center">记书摘</Link>
      </div>
      <Link to={`/book/${selected.id}?edit=1`} className="mt-5 inline-block text-sm text-[#746E62]">更新进度 / 暂放 / 标记读完 →</Link>
      <div className="mt-8 border-t border-black/10 pt-5"><h2 className="serif-title text-xl">最近想法</h2>
        {getReviewLayers(selected.id).slice().reverse().slice(0,3).map(note => <Link key={note.id} to={`/book/${selected.id}?tab=reviews&note=${note.id}`} className="mt-3 block rounded-lg border border-black/10 p-4"><p className="line-clamp-3 whitespace-pre-wrap">{note.content}</p></Link>)}
        {!getReviewLayers(selected.id).length && <p className="mt-3 text-sm text-[#746E62]">写下此刻的一个想法，从这里继续阅读。</p>}
      </div>
    </section>}
  </div>
}
