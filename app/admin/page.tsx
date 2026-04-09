'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useAuth } from '@/lib/auth-context'
import { useVoting } from '@/lib/voting-context'
import { Shield, BarChart3, Users, CheckCircle, LogOut, ArrowLeft, Terminal, Hammer, Activity } from 'lucide-react'

export default function AdminPage() {
  const router = useRouter()
  const { user, logout, isLoading } = useAuth()
  const { elections } = useVoting()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login')
      return
    }

    if (!isLoading && user && user.role !== 'admin') {
      router.push('/dashboard')
    }
  }, [user, isLoading, router])

  if (isLoading || !user || user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-black font-bold uppercase tracking-widest text-[10px]">Authenticating Admin...</div>
      </div>
    )
  }

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  const totalVotes = elections.reduce((sum, e) => sum + e.totalVotes, 0)
  const activeElections = elections.filter(e => e.status === 'active').length
  const totalCandidates = elections.reduce((sum, e) => sum + e.candidates.length, 0)

  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white">
      {/* Heavy Top Bar */}
      <div className="bg-black text-white py-2 px-4 text-[10px] font-bold tracking-[0.2em] flex justify-center uppercase items-center gap-2 relative z-50">
        SYSTEM OVERVIEW — ADMINISTRATIVE ROOT ACCESS
      </div>

      {/* Navigation */}
      <nav className="border-b-2 border-black sticky top-0 z-40 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-black rounded-none flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tighter leading-none uppercase">Admin Console</span>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Status: Restricted</span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right hidden sm:block">
              <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold mb-0.5">ID: {user.username}</p>
              <p className="font-black text-xs uppercase">Root Power</p>
            </div>
            <Button
              onClick={handleLogout}
              className="bg-black hover:bg-black/80 text-white rounded-none font-bold text-[10px] uppercase tracking-[0.2em] h-10 px-6"
            >
              Terminate
            </Button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-16 gap-8">
          <div>
            <Link href="/dashboard" className="inline-flex items-center text-[10px] font-bold text-gray-400 hover:text-black transition-colors mb-6 uppercase tracking-[0.2em] border-b-2 border-transparent hover:border-black">
              <ArrowLeft className="w-3 h-3 mr-2" /> Return to Panel
            </Link>
            <h1 className="text-5xl sm:text-7xl font-black tracking-tighter uppercase leading-none">Control.</h1>
            <p className="text-gray-500 font-medium max-w-xl mt-4">Full oversight of the State Election 2026 ledger, candidates, and verification systems.</p>
          </div>
          <div className="bg-black text-white p-6 shadow-[10px_10px_0px_0px_rgba(229,231,235,1)]">
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] mb-1">System Health</p>
            <p className="text-2xl font-black tracking-tighter uppercase whitespace-nowrap">Operational 100%</p>
          </div>
        </div>

        {/* Statistics Boxes */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          <div className="border-4 border-black p-6 bg-white">
            <BarChart3 className="w-8 h-8 mb-4" />
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Elections</p>
            <p className="text-4xl font-black mt-1">{elections.length}</p>
          </div>
          <div className="border-4 border-black p-6 bg-black text-white shadow-[8px_8px_0px_0px_rgba(200,200,200,1)]">
            <Activity className="w-8 h-8 mb-4" />
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Active</p>
            <p className="text-4xl font-black mt-1">{activeElections}</p>
          </div>
          <div className="border-4 border-black p-6 bg-white">
            <Users className="w-8 h-8 mb-4" />
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Total Roster</p>
            <p className="text-4xl font-black mt-1">{totalCandidates}</p>
          </div>
          <div className="border-4 border-black p-6 bg-white">
            <CheckCircle className="w-8 h-8 mb-4" />
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Total Cast</p>
            <p className="text-4xl font-black mt-1">{totalVotes}</p>
          </div>
        </div>

        {/* Election Detail Lists */}
        <div className="space-y-12">
          <h2 className="text-2xl font-black uppercase tracking-tighter border-b-4 border-black pb-4 inline-block">Managed Ledger Records</h2>
          
          {elections.map(election => (
            <div key={election.id} className="border-4 border-black p-8 relative">
              <div className="flex flex-col md:flex-row justify-between gap-8">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-4">
                    <h3 className="text-3xl sm:text-4xl font-black uppercase tracking-tighter leading-none">{election.title}</h3>
                    <div className="bg-black text-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em]">
                      {election.status}
                    </div>
                  </div>
                  <p className="text-gray-500 font-medium max-w-2xl mb-8">{election.description}</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                    {election.candidates.map(candidate => (
                      <div key={candidate.id} className="border-t-2 border-gray-100 pt-4">
                        <div className="flex justify-between items-baseline">
                          <span className="text-xl font-black uppercase tracking-tighter">{candidate.party}</span>
                          <span className="text-lg font-mono font-bold">{candidate.votes}</span>
                        </div>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none mt-1">{candidate.name}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="shrink-0 flex self-start">
                  <Link href={`/results/${election.id}`}>
                    <Button className="bg-black hover:bg-black/80 text-white rounded-none font-bold uppercase tracking-[0.2em] text-[10px] px-8 py-4 h-auto shadow-md">
                      View Tally Record
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* System Terminal Mockup */}
        <div className="mt-24 border-4 border-black bg-gray-50 p-8 font-mono">
           <div className="flex items-center gap-3 mb-6 border-b border-gray-200 pb-4">
              <Terminal className="w-5 h-5" />
              <span className="text-sm font-bold uppercase tracking-widest">Digital Ledger Terminal</span>
           </div>
           <div className="space-y-2 text-sm text-gray-600">
              <p>SYSTEM ACCESS GRANTED AT {new Date().toISOString()}</p>
              <p>BLOCK_EXPLORER: ACTIVE</p>
              <p>CONSENSUS_PROTOCOL: SHA256-PROOF-OF-VOTE</p>
              <p>ANONYMITY_LAYER: ZERO-KNOWLEDGE-PROXY-ENABLED</p>
              <p className="text-black font-bold mt-4">SYSTEM READY.</p>
           </div>
        </div>
      </main>
    </div>
  )
}
