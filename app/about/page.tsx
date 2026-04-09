'use client'

import { motion } from 'framer-motion'
import { Shield, Lock, FileText, CheckCircle, Database } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function AboutPage() {
  const fadeIn = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  return (
    <main className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white flex flex-col">
      {/* Heavy Top Bar */}
      <div className="bg-black text-white py-2 px-4 text-[10px] font-bold tracking-[0.2em] flex justify-center uppercase items-center gap-2 relative z-50">
        STATE ELECTIONS 2026 — SYSTEM ARCHITECTURE
      </div>

      <nav className="bg-white border-b-2 border-black sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-6 h-6 bg-black rounded-none"></div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tighter leading-none">2026</span>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mt-1">Documentation</span>
            </div>
          </Link>
          <Link href="/">
            <Button variant="ghost" className="font-bold text-[10px] uppercase tracking-[0.2em] hover:bg-black hover:text-white rounded-none border-2 border-black px-6">Return Home</Button>
          </Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-24 flex-1">
        <motion.div initial="initial" animate="animate" variants={fadeIn} className="mb-16 border-b-2 border-black pb-12">
          <div className="inline-flex border-2 border-black px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] mb-4">
            Technical Specification
          </div>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6">
            System Architecture <br/><span className="text-gray-400">& Mechanics.</span>
          </h1>
          <p className="text-xl text-gray-500 font-medium max-w-2xl leading-relaxed">
            A comprehensive overview of how the 2026 infrastructure secures, processes, and validates electoral integrity.
          </p>
        </motion.div>

        <div className="space-y-12">
          {/* Section 1 */}
          <motion.section variants={fadeIn} initial="initial" whileInView="animate" viewport={{ once: true }}>
            <div className="bg-white p-8 md:p-12 border-2 border-black flex flex-col md:flex-row gap-8 relative">
              <div className="absolute top-0 right-0 bg-black text-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em]">01</div>
              <div className="shrink-0 pt-2">
                <Lock className="w-12 h-12 text-black" />
              </div>
              <div className="pr-12">
                <h2 className="text-2xl font-black uppercase tracking-tighter mb-4">Identity Verification & Zero-Knowledge Proofs</h2>
                <div className="space-y-4 text-gray-500 font-medium leading-relaxed">
                  <p>
                    Before a ballot is issued, the system verifies voter identity through registered national credentials (Aadhaar). To ensure strict voter anonymity, the system employs conceptual Zero-Knowledge Proofs (ZKP).
                  </p>
                  <p>
                    This means the network mathematically verifies that a citizen is eligible, over 18, and hasn't voted yet, without linking their explicit identity to their actual ballot choice. Once verified, the voter's Aadhaar is cryptographically hashed, rendering raw identity data inaccessible.
                  </p>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Section 2 */}
          <motion.section variants={fadeIn} initial="initial" whileInView="animate" viewport={{ once: true }}>
            <div className="bg-white p-8 md:p-12 border-2 border-black flex flex-col md:flex-row gap-8 relative">
              <div className="absolute top-0 right-0 bg-black text-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em]">02</div>
              <div className="shrink-0 pt-2">
                <FileText className="w-12 h-12 text-black" />
              </div>
              <div className="pr-12">
                <h2 className="text-2xl font-black uppercase tracking-tighter mb-4">The Immutable Ballot Casting</h2>
                <div className="space-y-4 text-gray-500 font-medium leading-relaxed">
                  <p>
                    When a choice is made and signed, a transaction block is generated. This block contains the candidate hash, the election ID, and the obfuscated signature of the voter. 
                  </p>
                  <p>
                    Crucially, because the ledger enforces uniqueness on the voter's signature hash, it mathematically prevents any duplicate transactions (double voting). The system inherently rejects secondary blocks sharing an identical voter signature source.
                  </p>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Section 3 */}
          <motion.section variants={fadeIn} initial="initial" whileInView="animate" viewport={{ once: true }}>
            <div className="bg-white p-8 md:p-12 border-2 border-black flex flex-col md:flex-row gap-8 relative">
              <div className="absolute top-0 right-0 bg-black text-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em]">03</div>
              <div className="shrink-0 pt-2">
                <Database className="w-12 h-12 text-black" />
              </div>
              <div className="pr-12">
                <h2 className="text-2xl font-black uppercase tracking-tighter mb-4">Distributed Ledger Mining</h2>
                <div className="space-y-4 text-gray-500 font-medium leading-relaxed">
                  <p>
                    The cast ballot enters a mempool. The server node runs a Proof of Work (PoW) algorithm to mine the block into the blockchain. 
                  </p>
                  <p>
                    Each new block contains the SHA-256 hash of the previous block, creating an unbreakable chain. If a malicious actor attempts to alter a historical vote, they would invalidate the hash of every subsequent block, rendering the tampering instantly detectable by the network consensus.
                  </p>
                </div>
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </main>
  )
}
