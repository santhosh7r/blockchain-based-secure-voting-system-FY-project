'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/lib/auth-context'
import { useVoting } from '@/lib/voting-context'
import { Landmark, ArrowLeft, ShieldCheck, UserCheck, Lock, CheckCircle } from 'lucide-react'

export default function VotePage() {
  const router = useRouter()
  const params = useParams()
  const electionId = params.id as string
  
  const { user, markAsVoted, isLoading } = useAuth()
  const { selectedElection, selectElection, castVote } = useVoting()
  const [selectedCandidate, setSelectedCandidate] = useState<string | null>(null)
  const [hasVoted, setHasVoted] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login')
      return
    }

    if (user?.hasVoted) {
      setHasVoted(true)
    }
  }, [user, isLoading, router])

  useEffect(() => {
    selectElection(electionId)
  }, [electionId, selectElection])

  if (isLoading || !user || !selectedElection) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-black text-[10px] font-bold uppercase tracking-[0.2em] flex items-center gap-2">
          <span className="w-2 h-2 bg-black rounded-full animate-ping"></span> VALIDATING CREDENTIALS...
        </div>
      </div>
    )
  }

  const handleVote = async () => {
    if (!selectedCandidate || !user) return
    setErrorMessage('')

    try {
      await castVote(electionId, selectedCandidate, user.username)
      markAsVoted()
      setHasVoted(true)
    } catch (err: any) {
      setErrorMessage(err.message || 'System fault: Failed to broadcast to the digital ledger.')
    }
  }

  const handleBack = () => {
    router.push('/dashboard')
  }

  return (
    <div className="min-h-screen bg-white font-sans text-black flex flex-col selection:bg-black selection:text-white">
      {/* Heavy Top Bar */}
      <div className="bg-black text-white py-2 px-4 text-[10px] font-bold tracking-[0.2em] flex justify-center uppercase items-center gap-2 relative z-50">
        STATE ELECTIONS 2026 — OFFICIAL BALLOT BOX
      </div>

      {/* Navigation */}
      <nav className="bg-white border-b-2 border-black sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-black rounded-none"></div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tighter leading-none">2026.</span>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mt-1">Proxy: {user.username}</span>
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
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full flex-1">
        
        {hasVoted ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="border-2 border-black p-12 flex flex-col items-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
            >
              <div className="w-24 h-24 bg-black text-white rounded-none flex items-center justify-center mb-8">
                <CheckCircle className="w-12 h-12" />
              </div>
            </motion.div>
            <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter text-center mb-4">
              Ballot Encrypted.
            </h1>
            <p className="text-gray-500 font-medium text-center max-w-lg mb-10 text-lg">
              Your block has been distributed to the ledger and confirmed via cryptographic consensus. Your selection remains permanently anonymous.
            </p>
            <div className="bg-gray-100 border border-gray-300 w-full max-w-sm p-4 text-[10px] uppercase font-bold text-center mb-12 tracking-[0.2em]">
              Receipt: {Math.random().toString(36).substring(2, 18)}
            </div>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Button
                onClick={() => router.push('/live-results')}
                className="bg-black hover:bg-black/80 font-bold rounded-none h-14 px-10 tracking-[0.2em] uppercase text-xs transition-transform hover:scale-105 text-white"
              >
                View Live Tally
              </Button>
              <Button
                onClick={handleBack}
                variant="outline"
                className="border-2 border-black hover:bg-black hover:text-white font-bold rounded-none h-14 px-10 tracking-[0.2em] uppercase text-xs transition-transform hover:scale-105"
              >
                Return to Panel
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-12"
          >
            {errorMessage && (
              <div className="bg-black text-white p-4 text-xs font-bold tracking-wide uppercase">
                {errorMessage}
              </div>
            )}

            {/* Step Indicator */}
            <div className="flex items-center gap-4 mb-16 border-b-2 border-black pb-8">
              <div className="flex items-center gap-3 bg-black text-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em]">
                <UserCheck className="w-3 h-3" /> 1. Identity Verified
              </div>
              <div className="w-8 h-[2px] bg-black"></div>
              <div className="flex items-center gap-3 bg-white text-black border-2 border-black px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <CheckCircle className="w-3 h-3" /> 2. Cast Ballot
              </div>
              <div className="w-8 h-[2px] bg-gray-200"></div>
              <div className="flex items-center gap-3 border-2 border-gray-100 text-gray-300 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em]">
                <ShieldCheck className="w-3 h-3" /> 3. Finalize
              </div>
            </div>

            {/* Election Header */}
            <div className="border-b-4 border-black pb-12 flex flex-col sm:flex-row justify-between sm:items-end gap-6">
              <div>
                <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tighter mb-4">
                  {selectedElection.title}
                </h1>
                <p className="text-xl text-gray-500 font-medium max-w-2xl">
                  {selectedElection.description}
                </p>
              </div>
              <div className="flex gap-12 pt-4 sm:pt-0 shrink-0 font-mono">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 mb-1">Casted</span>
                  <span className="text-3xl font-black leading-none">{selectedElection.totalVotes}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 mb-1">Roster</span>
                  <span className="text-3xl font-black leading-none">{selectedElection.candidates.length}</span>
                </div>
              </div>
            </div>

            {/* Voting Notice */}
            <div className="bg-black text-white p-6 flex flex-col sm:flex-row gap-6 items-start">
              <Lock className="w-8 h-8 shrink-0 mt-1" />
              <div>
                <h3 className="font-bold mb-2 uppercase tracking-[0.1em]">Immutable Action Warning</h3>
                <p className="text-gray-400 font-medium text-sm leading-relaxed">
                  Review options carefully. Submitting a selection generates a cryptographic proof that cannot be erased or modified. 
                  Do not select an option unless certain of formal completion.
                </p>
              </div>
            </div>

            {/* Candidates */}
            <div>
              <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-6 border-b border-gray-200 pb-4">
                Official Roster Selection
              </h2>
              <div className="grid grid-cols-1 gap-4">
                {selectedElection.candidates.map((candidate, idx) => {
                  const isSelected = selectedCandidate === candidate.id;
                  return (
                    <motion.button
                      key={candidate.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      onClick={() => setSelectedCandidate(candidate.id)}
                      className={`text-left border-4 p-6 transition-all flex flex-col sm:flex-row gap-6 justify-between sm:items-center relative overflow-hidden ${
                        isSelected
                          ? 'bg-black text-white border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]'
                          : 'bg-white text-black border-gray-200 hover:border-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'
                      }`}
                    >
                      {isSelected && (
                        <div className="absolute top-0 right-0 bg-white text-black px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] transform rotate-0">
                          Selected
                        </div>
                      )}
                      <div className="flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 mb-2">
                          <h3 className={`text-4xl sm:text-6xl font-black uppercase tracking-tighter leading-none ${isSelected ? 'text-white' : 'text-black'}`}>
                            {candidate.party}
                          </h3>
                          <span className={`text-sm sm:text-base font-bold uppercase tracking-widest mt-1 sm:mt-0 ${isSelected ? 'text-gray-400' : 'text-gray-500'}`}>
                            {candidate.name}
                          </span>
                        </div>
                        <p className={`font-medium mt-4 max-w-xl ${isSelected ? 'text-gray-300' : 'text-gray-500'}`}>{candidate.description}</p>
                      </div>
                      
                      <div className={`shrink-0 flex items-center justify-center w-8 h-8 rounded-none border-2 transition-colors ${isSelected ? 'border-white' : 'border-gray-300'}`}>
                        {isSelected && (
                          <motion.div 
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="w-4 h-4 bg-white rounded-none" 
                          />
                        )}
                      </div>
                    </motion.button>
                  )
                })}
              </div>
            </div>

            {/* Submit Block */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="border-t-4 border-black pt-10 flex flex-col sm:flex-row justify-between items-center gap-8 mt-16 mb-24"
            >
              <div className="flex-1 text-center sm:text-left">
                {selectedCandidate ? (
                  <motion.div
                    key={selectedCandidate}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-1">Primary Selection Indicator</p>
                    <p className="text-2xl sm:text-3xl font-black uppercase tracking-tighter">
                      {selectedElection.candidates.find(c => c.id === selectedCandidate)?.name}
                    </p>
                  </motion.div>
                ) : (
                  <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-[10px]">Acknowledge an indicator above to proceed</p>
                )}
              </div>
              <Button
                onClick={handleVote}
                disabled={!selectedCandidate || isLoading}
                className={`w-full sm:w-auto font-bold rounded-none h-16 px-12 uppercase tracking-[0.2em] text-xs shrink-0 transition-all ${selectedCandidate ? 'bg-black hover:bg-black/80 text-white hover:scale-105 shadow-xl' : 'bg-gray-100 text-gray-400 border-2 border-gray-200'}`}
              >
                {isLoading ? 'Encrypting...' : 'Sign & Broadcast Ballot'}
              </Button>
            </motion.div>
          </motion.div>
        )}
      </main>
    </div>
  )
}
