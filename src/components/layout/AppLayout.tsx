import { Outlet } from 'react-router-dom'
import { isGuest, switchGuestMode } from '../../lib/guest'
import Sidebar from './Sidebar'
import BottomNav from './BottomNav'
import SyncStatus from '../SyncStatus'
export default function AppLayout() {
  return <div className="app-shell"><Sidebar /><main className="min-h-svh md:ml-[260px]">{isGuest && (
    <div className="flex items-center justify-between bg-[#E7F0E8] px-4 py-2 text-xs text-[#36583C]">
      游客体验 · 退出后清除
      <button className="p-2 font-medium underline" onClick={() => switchGuestMode(false)}>结束体验，登录或注册</button>
    </div>
  )}<SyncStatus /><Outlet /></main><BottomNav /></div>
}
