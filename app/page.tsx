'use client'

import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Shield, Lock, CheckCircle, Component, Landmark, ArrowRight, Library, ShieldAlert } from 'lucide-react'
import Link from 'next/link'

export default function HomePage() {
  const router = useRouter()

  const fadeIn = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  }

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  return (
    <main className="h-screen bg-white text-black font-sans overflow-hidden selection:bg-black selection:text-white flex flex-col relative w-full">
      {/* Heavy Top Bar */}
      <div className="bg-black text-white py-2 px-4 text-[10px] font-bold tracking-[0.2em] flex justify-center uppercase items-center gap-2 relative z-50 shrink-0">
        OFFICIAL INFRASTRUCTURE — STATE ELECTIONS 2026
      </div>

      {/* Static Minimal Navigation */}
      <nav className="w-full relative z-40 bg-white shrink-0 border-b-2 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => router.push('/')}
          >
            <div className="w-6 h-6 bg-black rounded-none"></div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tighter leading-none">2026</span>
            </div>
          </div>
          
          <div className="flex gap-4 items-center">
            <Link href="/live-results" className="mr-4">
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500 hover:text-black transition-colors flex items-center gap-1">
                Live Results
              </span>
            </Link>
            <Link href="/about" className="mr-4">
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500 hover:text-black transition-colors flex items-center gap-1">
                About Architecture
              </span>
            </Link>
            <Button 
              onClick={() => router.push('/login')}
              className="bg-black hover:bg-black/80 text-white rounded-none font-bold px-6 py-0 h-10 text-[10px] uppercase tracking-[0.2em]"
            >
              Sign In
            </Button>
            <Button 
              onClick={() => router.push('/register')}
              className="bg-black hover:bg-black/80 text-white rounded-none font-bold px-6 py-0 h-10 text-[10px] uppercase tracking-[0.2em]"
            >
              Register 
            </Button>
          </div>
        </div>
      </nav>

      {/* Brutalist Hero Section */}
      <section className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full relative">
        <motion.div 
          className="flex flex-col space-y-8"
          variants={stagger}
          initial="initial"
          animate="animate"
        >
          <motion.div variants={fadeIn} className="inline-flex items-center gap-2 border-2 border-black px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] max-w-max">
            <span className="w-2 h-2 bg-black rounded-full animate-pulse"></span>
            ACTIVE POLL
          </motion.div>
          
          <motion.h1 variants={fadeIn} className="text-6xl md:text-8xl lg:text-[10rem] font-black leading-[0.85] tracking-tighter uppercase">
            Decide. <br/> <span className="text-gray-300">2026</span>
          </motion.h1>
          
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-24 lg:items-end mt-4">
            <motion.p variants={fadeIn} className="text-xl lg:text-3xl font-medium tracking-tight max-w-xl text-gray-400 leading-tight">
              One identity, one cryptographic ballot. Experience zero-knowledge proof state elections.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex gap-4">
              <Button 
                onClick={() => router.push('/register')}
                className="bg-black hover:bg-black/80 text-white font-bold h-16 px-10 rounded-none text-xs uppercase tracking-[0.2em] transition-transform hover:scale-105"
              >
                Create Identity <ArrowRight className="w-4 h-4 ml-3" />
              </Button>
            </motion.div>
          </div>

          <motion.div variants={fadeIn} className="pt-8 w-full">
            <div className="flex flex-wrap gap-4 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
               <span>TVK</span><span>•</span>
               <span>DMK</span><span>•</span>
               <span>AIADMK</span><span>•</span>
               <span>BJP</span><span>•</span>
               <span>INC</span><span>•</span>
               <span>PMK</span><span>•</span>
               <span>NTK</span><span>•</span>
               <span>MNM</span><span>•</span>
               <span>DMDK</span><span>•</span>
               <span>VCK</span><span>•</span>
               <span>MDMK</span>
            </div>
          </motion.div>

        </motion.div>
      </section>
    </main>
  )
}
