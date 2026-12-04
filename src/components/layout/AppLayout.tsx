import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import BottomNav from './BottomNav'
import SyncStatus from '../SyncStatus'
export default function AppLayout() {
  return <div className="app-shell"><Sidebar /><main className="min-h-svh md:ml-[260px]"><SyncStatus /><Outlet /></main><BottomNav /></div>
}
