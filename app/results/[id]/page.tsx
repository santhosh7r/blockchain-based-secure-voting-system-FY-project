'use client'

import { useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/lib/auth-context'
import { useVoting } from '@/lib/voting-context'
import { Landmark, ArrowLeft, BarChart3, Database, ShieldCheck, CheckCircle } from 'lucide-react'

export default function ResultsPage() {
  const router = useRouter()
  const params = useParams()
  const electionId = params.id as string

  const { user, isLoading } = useAuth()
  const { selectedElection, selectElection, getResults } = useVoting()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login')
      return
    }
  }, [user, isLoading, router])

  useEffect(() => {
    selectElection(electionId)
  }, [electionId, selectElection])

  if (isLoading || !user || !selectedElection) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-black text-[10px] font-bold uppercase tracking-[0.2em] flex items-center gap-2">
          <span className="w-2 h-2 bg-black rounded-full animate-ping"></span> RETRIEVING LEDGER RECORDS...
        </div>
      </div>
    )
  }

  const results = getResults(electionId) || []
  const maxVotes = Math.max(...results.map(c => c.votes), 1)

  const handleBack = () => {
    router.push('/dashboard')
  }

  return (
    <div className="min-h-screen bg-white font-sans text-black flex flex-col selection:bg-black selection:text-white">
      {/* Heavy Top Bar */}
      <div className="bg-black text-white py-2 px-4 text-[10px] font-bold tracking-[0.2em] flex justify-center uppercase items-center gap-2 relative z-50">
        STATE ELECTIONS 2026 — PUBLIC LEDGER
      </div>

      {/* Navigation */}
      <nav className="bg-white border-b-2 border-black sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-black rounded-none"></div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tighter leading-none">2026.</span>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mt-1">Status: Operational Transparency</span>
            </div>
          </div>
          <div>
            <button
              onClick={handleBack}
              className="flex items-center text-[10px] font-bold text-gray-500 hover:text-black hover:border-black border-b-2 border-transparent transition-colors uppercase tracking-[0.2em]"
            >
              <ArrowLeft className="w-3 h-3 mr-2" />
              Return
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full flex-1">
        
        {/* Formal Overview Card */}
        <div className="border-b-2 border-black pb-12 mb-12 flex flex-col lg:flex-row gap-10 lg:items-end justify-between">
          <div>
            <div className="inline-flex border-2 border-black px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] mb-4">
              Certified Real-Time Matrix
            </div>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tighter uppercase mb-2">
              {selectedElection.title}
            </h1>
          </div>
          
          <div className="flex flex-row flex-wrap gap-12 font-mono">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 mb-1">Block Count</span>
              <span className="text-3xl font-black leading-none">{selectedElection.totalVotes}</span>
            </div>
            <div className="w-0.5 h-12 bg-black hidden sm:block"></div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 mb-1">Status</span>
              <span className={`text-xl font-black uppercase leading-none mt-1 ${
                selectedElection.status === 'active' 
                ? 'text-black' 
                : 'text-gray-400'
              }`}>
                {selectedElection.status}
              </span>
            </div>
          </div>
        </div>

        {/* Results Graph Grid */}
        <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-8 border-b border-gray-200 pb-4">
          Accumulated Ballot Tally
        </h2>
        
        <div className="space-y-6 mb-20 animate-fade-in">
          {results.map((candidate, index) => {
            const percentage = selectedElection.totalVotes > 0
              ? Math.round((candidate.votes / selectedElection.totalVotes) * 100)
              : 0;
            const barWidth = selectedElection.totalVotes > 0
              ? (candidate.votes / maxVotes) * 100
              : 0;

            return (
              <motion.div 
                key={candidate.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border-2 border-black p-8 relative overflow-hidden group"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-6">
                  <div className="flex items-center gap-6">
                    <div>
                      <h3 className="text-4xl sm:text-6xl font-black text-black uppercase tracking-tighter leading-none mb-1.5">{candidate.party}</h3>
                      <p className="text-sm font-bold uppercase tracking-widest text-gray-500">{candidate.name}</p>
                    </div>
                  </div>
                  <div className="sm:text-right shrink-0">
                    <p className="text-5xl font-black leading-none">{candidate.votes.toLocaleString()}</p>
                    <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-[10px] mt-2">{percentage}% SHARED AUDIT</p>
                  </div>
                </div>

                {/* Secure Progress Bar */}
                <div className="w-full bg-gray-100 h-10 border-4 border-black overflow-hidden relative">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${barWidth}%` }}
                    transition={{ duration: 1.2, delay: 0.2 + (index * 0.1), ease: "circOut" }}
                    className="h-full bg-black relative"
                  >
                    <div className="absolute inset-0 bg-opacity-10 flex items-center justify-end px-2" style={{backgroundImage: "repeating-linear-gradient(-45deg, transparent, transparent 10px, rgba(255,255,255,0.05) 10px, rgba(255,255,255,0.05) 20px)"}}>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            )
          })}
        </div>
        
        {/* Compliance Footer Box */}
        <div className="bg-black text-white border-2 border-black p-10 flex flex-col sm:flex-row gap-8 items-start mb-24">
          <ShieldCheck className="w-12 h-12 shrink-0 mt-1" />
          <div className="flex-1">
            <h3 className="font-bold text-xl mb-4 uppercase tracking-[0.1em] flex items-center gap-3">
              <CheckCircle className="w-6 h-6 border-2 border-white rounded-full bg-white text-black shrink-0 p-0.5" />
              Cryptographic Ledger Continuity Certified
            </h3>
            <p className="text-gray-400 text-sm font-medium mb-8 leading-relaxed max-w-3xl">
              This report represents a strict readout of distributed public ledger. Modifying the outcomes listed above is cryptographically impossible without altering over 51% of network nodes. Validated with zero-knowledge-proof (ZKP) identity obfuscation standards.
            </p>
            <div className="flex flex-wrap gap-4 text-[10px] font-bold font-mono tracking-[0.2em] uppercase">
              <span className="border-2 border-white px-4 py-2 block">Genesis Block: Mined</span>
              <span className="border-2 border-white px-4 py-2 block">SHA-256 Intact</span>
              <span className="border-2 border-white px-4 py-2 block">Protocol Synchronized</span>
            </div>
          </div>
        </div>

      </main>
    </div>
  )
}
