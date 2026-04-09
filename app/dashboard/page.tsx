'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/lib/auth-context'
import { useVoting } from '@/lib/voting-context'
import { Landmark, LogOut, CheckCircle, ShieldCheck, FileText, ChevronRight, ShieldAlert, ArrowRight, UserCheck, Search, Activity } from 'lucide-react'

export default function DashboardPage() {
  const router = useRouter()
  const { user, logout, isLoading } = useAuth()
  const { elections } = useVoting()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login')
    }
  }, [user, isLoading, router])

  if (isLoading || !user) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-black text-[10px] font-bold uppercase tracking-[0.2em] flex items-center gap-2">
          <span className="w-2 h-2 bg-black rounded-full animate-ping"></span> LOADING STATE INFRASTRUCTURE...
        </div>
      </div>
    )
  }

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-white font-sans text-black flex flex-col selection:bg-black selection:text-white">
      {/* Heavy Top Bar */}
      <div className="bg-black text-white py-2 px-4 text-[10px] font-bold tracking-[0.2em] flex justify-center uppercase items-center gap-2 relative z-50">
        STATE ELECTIONS 2026 — INTERNAL REGISTRY
      </div>

      {/* Navigation */}
      <nav className="bg-white border-b-2 border-black sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-black rounded-none"></div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tighter leading-none">2026</span>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mt-1">Clearance: {user.role}</span>
            </div>
          </div>
          <div className="flex items-center gap-8">
            <div className="text-right hidden sm:block">
              <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold mb-0.5">Active Identity</p>
              <p className="font-black text-sm">{user.username}</p>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="border-2 border-black text-black hover:bg-black hover:text-white rounded-none font-bold text-[10px] uppercase tracking-[0.2em] h-10 px-6 transition-colors"
            >
              Terminate
            </Button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        
        {/* Welcome Block */}
        <div className="border-b-2 border-black pb-12 mb-12 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
          <div>
            <div className="inline-flex border-2 border-black px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] mb-4">
              Authenticated Account
            </div>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tighter uppercase mb-2">Government Panel</h1>
            <p className="text-gray-500 font-medium tracking-tight">
              {user.role === 'admin' ? 'Administrative root access' : 'Election management and individual ballot control'}
            </p>
          </div>
        </div>

        {!user.hasVoted && elections.some(e => e.status === 'active') && (
          <div className="bg-black text-white p-8 sm:p-12 border-4 border-black mb-12 flex flex-col md:flex-row justify-between items-center gap-8 shadow-[12px_12px_0px_0px_rgba(229,231,235,1)]">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <ShieldAlert className="w-8 h-8" />
                <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Action Required</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tighter leading-none mb-4">You have (1) Pending Ballot</h2>
              <p className="text-gray-400 font-medium max-w-lg">The system has detected an active legislative poll awaiting your cryptographic signature. Cast your vote now to ensure ledger finality.</p>
            </div>
            <Link href={`/vote/${elections.find(e => e.status === 'active')?.id}`} className="w-full md:w-auto">
              <Button className="w-full bg-white hover:bg-gray-100 text-black border-4 border-white rounded-none font-bold uppercase tracking-[0.2em] text-xs px-12 py-8 h-auto shadow-2xl transition-transform hover:scale-105">
                Cast Ballot Now <ArrowRight className="w-5 h-5 ml-4" />
              </Button>
            </Link>
          </div>
        )}

        {/* Progress System */}
        <div className="flex flex-wrap items-center gap-4 mb-16 border-t-2 border-black pt-8">
          <div className="flex items-center gap-3 bg-black text-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em]">
            <UserCheck className="w-3 h-3" /> 1. Verified Identity
          </div>
          <div className="w-8 h-[2px] bg-black hidden sm:block"></div>
          <div className={`flex items-center gap-3 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] border-2 border-black transition-colors ${user.hasVoted ? 'bg-black text-white' : 'bg-white text-black animate-pulse'}`}>
            <Activity className="w-3 h-3" /> 2. Secure Ballot
          </div>
          <div className="w-8 h-[2px] bg-black hidden sm:block"></div>
          <div className="flex items-center gap-3 border-2 border-gray-200 text-gray-400 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em]">
            <Search className="w-3 h-3" /> 3. Shared Tally
          </div>
        </div>

        {user.role === 'admin' && (
          <div className="mb-12">
            <div className="bg-black text-white p-8 border-2 border-black flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="font-bold text-lg mb-1 tracking-tight">Administrative Oversight</h3>
                <p className="text-gray-400 text-sm">Access the underlying infrastructure commands.</p>
              </div>
              <Link href="/admin">
                <Button className="bg-white hover:bg-gray-200 text-black border-2 border-white rounded-none font-bold uppercase tracking-[0.2em] text-[10px] px-8 py-6 h-auto">
                  Enter Console
                </Button>
              </Link>
            </div>
          </div>
        )}

        {/* Elections Display */}
        <div className="flex flex-col gap-12">
          
          <div className="w-full">
            <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-8 border-b border-gray-200 pb-4">
              Active Official Ballots
            </h2>
            
            {elections.length === 0 ? (
              <div className="border-2 border-dashed border-gray-300 p-20 text-center">
                <p className="text-gray-400 font-bold uppercase text-[10px] tracking-[0.2em]">No official elections scheduled at this time.</p>
              </div>
            ) : (
              <div className="space-y-12">
                {elections.map((election, idx) => {
                  const maxVotes = Math.max(...election.candidates.map(c => c.votes || 0), 1)

                  return (
                    <motion.div
                      key={election.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="border-2 border-black p-8 sm:p-12 relative"
                    >
                      {/* Active tag */}
                      {election.status === 'active' && (
                        <div className="absolute top-0 right-0 border-b-2 border-l-2 border-black bg-black text-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em]">
                          Active Block
                        </div>
                      )}

                      <div className="mb-10">
                        <h3 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter mb-4">{election.title}</h3>
                        <p className="text-gray-500 font-medium mb-6 max-w-2xl">{election.description}</p>
                        
                        <div className="flex flex-wrap gap-8 text-[10px] uppercase tracking-[0.2em] font-bold font-mono">
                          <div className="flex flex-col text-gray-500">
                            <span>Cast</span>
                            <span className="text-black text-xl">{election.totalVotes}</span>
                          </div>
                          <div className="flex flex-col text-gray-500">
                            <span>Roster</span>
                            <span className="text-black text-xl">{election.candidates.length}</span>
                          </div>
                        </div>
                      </div>

                      <div className="border-t-2 border-black pt-8">
                        <div className="flex flex-col w-full">
                          <div className="flex items-center gap-3 font-bold mb-8 uppercase tracking-[0.1em] text-sm justify-between">
                            <div className="flex items-center gap-3">
                              <CheckCircle className="w-6 h-6" /> LIVE TALLY:
                            </div>
                            {!user.hasVoted && (
                              <Link href={`/vote/${election.id}`}>
                                <Button className="bg-black hover:bg-black/80 text-white font-bold h-12 px-6 rounded-none text-[10px] uppercase tracking-[0.2em] transition-transform hover:scale-105">
                                  Cast Ballot <ChevronRight className="w-4 h-4 ml-2" />
                                </Button>
                              </Link>
                            )}
                            {user.hasVoted && (
                              <div className="text-[10px] bg-black text-white px-3 py-1 font-bold">VOTED</div>
                            )}
                          </div>
                          
                          {/* Live Results Progress Bars inline */}
                          <div className="space-y-6">
                            {[...election.candidates].sort((a,b) => (b.votes || 0) - (a.votes || 0)).map((candidate, cIdx) => (
                              <div key={candidate.id} className="w-full">
                                <div className="flex justify-between items-end mb-2">
                                  <div className="flex items-baseline gap-3">
                                    <span className="text-3xl font-black text-black uppercase tracking-tighter leading-none">{candidate.party}</span>
                                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest leading-none">{candidate.name}</span>
                                  </div>
                                  <div className="flex flex-col items-end">
                                    <span className="text-xl font-black font-mono text-black leading-none">{candidate.votes || 0}</span>
                                    <span className="text-[8px] font-bold text-gray-400 uppercase tracking-[0.1em]">Total Ballots</span>
                                  </div>
                                </div>
                                <div className="h-5 w-full bg-gray-100 overflow-hidden relative border-2 border-black">
                                  <motion.div 
                                    className="h-full bg-black"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${((candidate.votes || 0) / maxVotes) * 100}%` }}
                                    transition={{ duration: 1, ease: "circOut", delay: cIdx * 0.1 }}
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
