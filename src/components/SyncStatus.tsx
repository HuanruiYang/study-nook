import { useEffect, useState } from 'react'
import { getSyncState, SYNC_STATUS_EVENT, syncCloudLibrary } from '../lib/localStore'
import { isDevMode, useAuth } from '../hooks/useAuth'
export default function SyncStatus() {
  const { user } = useAuth()
  const [state, setState] = useState(getSyncState)
  const [details, setDetails] = useState(false)
  useEffect(() => {
    const update = () => setState(getSyncState())
    window.addEventListener(SYNC_STATUS_EVENT, update)
    return () => window.removeEventListener(SYNC_STATUS_EVENT, update)
  }, [])
  if (isDevMode) return null
  return <div className="px-4 pt-3 text-right text-xs text-[#746E62]" role="status">
    <button onClick={() => setDetails(!details)}>{state.busy ? '同步中…' : state.error ? `已保存到本机 · 同步失败${state.pending ? ` · ${state.pending} 项待同步` : ''}` : state.pending ? `已保存到本机 · ${state.pending} 项待同步` : state.lastSuccess ? `已同步 · ${new Date(state.lastSuccess).toLocaleTimeString('zh-CN')}` : '等待同步'}</button>
    {details && <div className="mt-2 rounded-lg border border-black/10 bg-[#FFFDF8] p-3"><p>{state.error || '回到页面时会自动检查更新。'}</p><button className="mt-2 text-[#3E684D]" disabled={state.busy} onClick={() => { if(user) void syncCloudLibrary(user.id).catch(() => {}) }}>重试同步</button></div>}
  </div>
}
