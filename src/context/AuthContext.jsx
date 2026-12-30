import React, { createContext, useContext, useEffect, useState } from 'react'
import { initialUsers } from '../data/mockData'
import { loadFromStorage, saveToStorage } from '../utils/storage'
import { hasPermission } from '../utils/permissions'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => loadFromStorage('ptc_session', null))

  useEffect(() => {
    saveToStorage('ptc_session', user)
  }, [user])

  const login = (email, password, allUsers = initialUsers) => {
    const found = allUsers.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password)
    if (!found) return { ok: false, message: 'Invalid email or password.' }
    if (found.status === 'Suspended') return { ok: false, message: 'Your account is suspended.' }
    setUser(found)
    return { ok: true, user: found }
  }

  const demoLogin = (role, allUsers = initialUsers) => {
    const found = allUsers.find(u => u.role === role)
    if (found) setUser(found)
    return found
  }

  const logout = () => setUser(null)
  const can = (perm) => hasPermission(user?.role, perm)

  return (
    <AuthContext.Provider value={{ user, setUser, login, demoLogin, logout, can }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
