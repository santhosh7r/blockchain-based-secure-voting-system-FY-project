'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { useVoting } from '@/lib/voting-context'
import { ArrowLeft, CheckCircle } from 'lucide-react'

export default function LiveResultsPage() {
  const router = useRouter()
  const { elections } = useVoting()

  return (
    <div className="min-h-screen bg-white font-sans text-black flex flex-col selection:bg-black selection:text-white">
      {/* Heavy Top Bar */}
      <div className="bg-black text-white py-2 px-4 text-[10px] font-bold tracking-[0.2em] flex justify-center uppercase items-center gap-2 relative z-50 shrink-0">
        STATE ELECTIONS 2026 — PUBLIC LEDGER
      </div>

      {/* Navigation */}
      <nav className="bg-white border-b-2 border-black sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-6 h-6 bg-black rounded-none"></div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tighter leading-none">2026</span>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mt-1">Status: Operational Transparency</span>
            </div>
          </Link>
          <div>
            <button
              onClick={() => router.push('/')}
              className="flex items-center text-[10px] font-bold text-gray-500 hover:text-black hover:border-black border-b-2 border-transparent transition-colors uppercase tracking-[0.2em]"
            >
              <ArrowLeft className="w-3 h-3 mr-2" />
              Return Home
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full flex-1">
        <h1 className="text-4xl sm:text-6xl font-black tracking-tighter uppercase mb-2">Live Tally</h1>
        <p className="text-gray-500 text-sm font-medium mb-12 uppercase tracking-[0.1em] border-b-2 border-black pb-8">Real-time public readout of the digital ledger</p>

        <div className="flex flex-col gap-12">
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
                          <span>Total Cast</span>
                          <span className="text-black text-xl">{election.totalVotes}</span>
                        </div>
                        <div className="flex flex-col text-gray-500">
                          <span>Status</span>
                          <span className="text-black text-xl">{election.status}</span>
                        </div>
                      </div>
                    </div>

                    <div className="border-t-2 border-black pt-8">
                      <div className="flex flex-col w-full">
                        <div className="flex items-center gap-3 font-bold mb-8 uppercase tracking-[0.1em] text-sm">
                          <CheckCircle className="w-6 h-6" /> VERIFIED TALLY:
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
                                  <span className="text-[8px] font-bold text-gray-400 uppercase tracking-[0.1em]">Public Tally</span>
                                </div>
                              </div>
                              <div className="h-6 w-full bg-gray-50 overflow-hidden relative border-2 border-black">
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
      </main>
    </div>
  )
}
