'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

export interface Candidate {
  id: string
  name: string
  party: string
  description: string
  votes: number
}

export interface Election {
  id: string
  title: string
  description: string
  startDate: Date
  endDate: Date
  status: 'upcoming' | 'active' | 'closed'
  candidates: Candidate[]
  totalVotes: number
}

interface VotingContextType {
  elections: Election[]
  selectedElection: Election | null
  selectElection: (id: string) => void
  castVote: (electionId: string, candidateId: string, userId: string) => Promise<void>
  getResults: (electionId: string) => Candidate[]
}

const VotingContext = createContext<VotingContextType | undefined>(undefined)

export function VotingProvider({ children }: { children: React.ReactNode }) {
  const [elections, setElections] = useState<Election[]>([])
  const [selectedElection, setSelectedElection] = useState<Election | null>(null)

  useEffect(() => {
    fetchElections()
  }, [])

  const fetchElections = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/elections`);
      if (res.ok) {
        const data = await res.json();
        setElections(data);
      }
    } catch (err) {
      console.error('Failed to fetch elections', err);
    }
  }

  const selectElection = (id: string) => {
    const election = elections.find(e => e.id === id)
    setSelectedElection(election || null)
  }

  const castVote = async (electionId: string, candidateId: string, userId: string) => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/vote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ electionId, candidateId, userId })
      });
      if (!res.ok) throw new Error('Failed to cast vote');
      
      // Update local state optimistic
      await fetchElections();
    } catch (err) {
      console.error(err);
      throw err;
    }
  }

  const getResults = (electionId: string) => {
    const election = elections.find(e => e.id === electionId)
    if (!election) return []
    
    return [...election.candidates].sort((a, b) => b.votes - a.votes)
  }

  return (
    <VotingContext.Provider value={{ elections, selectedElection, selectElection, castVote, getResults }}>
      {children}
    </VotingContext.Provider>
  )
}

export function useVoting() {
  const context = useContext(VotingContext)
  if (context === undefined) {
    throw new Error('useVoting must be used within VotingProvider')
  }
  return context
}
