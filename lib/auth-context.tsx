'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

export interface User {
  id: string
  username: string
  email: string
  role: 'voter' | 'admin'
  hasVoted: boolean
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (aadhaar: string, password: string) => Promise<void>
  register: (registerData: { fullName: string, aadhaar: string, dob: string, mobile: string, password: string }) => Promise<void>
  logout: () => void
  markAsVoted: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Load user from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('votechain_user')
    if (stored) {
      try {
        setUser(JSON.parse(stored))
      } catch (e) {
        localStorage.removeItem('votechain_user')
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (aadhaar: string, password: string) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ aadhaar, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Login failed');
    setUser(data.user);
    localStorage.setItem('votechain_user', JSON.stringify(data.user));
  }

  const register = async (registerData: { fullName: string, aadhaar: string, dob: string, mobile: string, password: string }) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(registerData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Registration failed');
    setUser(data.user);
    localStorage.setItem('votechain_user', JSON.stringify(data.user));
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('votechain_user')
  }

  const markAsVoted = () => {
    if (user) {
      const updated = { ...user, hasVoted: true }
      setUser(updated)
      localStorage.setItem('votechain_user', JSON.stringify(updated))
    }
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout, markAsVoted }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
