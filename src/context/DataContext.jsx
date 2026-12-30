import React, { createContext, useContext, useEffect, useState } from 'react'
import {
  initialUsers, initialStudents, initialGrades, initialAttendance,
  initialFees, initialPayments, initialMessages, initialEvents,
  initialMeetings, initialHomework, initialBehavior, initialGallery, initialNotifications
} from '../data/mockData'
import { loadFromStorage, saveToStorage } from '../utils/storage'

const DataContext = createContext()

export const DataProvider = ({ children }) => {
  const [users, setUsers] = useState(() => loadFromStorage('ptc_users', initialUsers))
  const [students, setStudents] = useState(() => loadFromStorage('ptc_students', initialStudents))
  const [grades, setGrades] = useState(() => loadFromStorage('ptc_grades', initialGrades))
  const [attendance, setAttendance] = useState(() => loadFromStorage('ptc_attendance', initialAttendance))
  const [fees, setFees] = useState(() => loadFromStorage('ptc_fees', initialFees))
  const [payments, setPayments] = useState(() => loadFromStorage('ptc_payments', initialPayments))
  const [messages, setMessages] = useState(() => loadFromStorage('ptc_messages', initialMessages))
  const [events, setEvents] = useState(() => loadFromStorage('ptc_events', initialEvents))
  const [meetings, setMeetings] = useState(() => loadFromStorage('ptc_meetings', initialMeetings))
  const [homework, setHomework] = useState(() => loadFromStorage('ptc_homework', initialHomework))
  const [behavior, setBehavior] = useState(() => loadFromStorage('ptc_behavior', initialBehavior))
  const [gallery, setGallery] = useState(() => loadFromStorage('ptc_gallery', initialGallery))
  const [notifications, setNotifications] = useState(() => loadFromStorage('ptc_notifs', initialNotifications))

  useEffect(() => saveToStorage('ptc_users', users), [users])
  useEffect(() => saveToStorage('ptc_students', students), [students])
  useEffect(() => saveToStorage('ptc_grades', grades), [grades])
  useEffect(() => saveToStorage('ptc_attendance', attendance), [attendance])
  useEffect(() => saveToStorage('ptc_fees', fees), [fees])
  useEffect(() => saveToStorage('ptc_payments', payments), [payments])
  useEffect(() => saveToStorage('ptc_messages', messages), [messages])
  useEffect(() => saveToStorage('ptc_events', events), [events])
  useEffect(() => saveToStorage('ptc_meetings', meetings), [meetings])
  useEffect(() => saveToStorage('ptc_homework', homework), [homework])
  useEffect(() => saveToStorage('ptc_behavior', behavior), [behavior])
  useEffect(() => saveToStorage('ptc_gallery', gallery), [gallery])
  useEffect(() => saveToStorage('ptc_notifs', notifications), [notifications])

  const notify = (text, userId = 'all') => {
    setNotifications(prev => [{ id: `nt-${Date.now()}`, userId, text, read: false, date: new Date().toISOString().slice(0, 10) }, ...prev])
  }

  return (
    <DataContext.Provider value={{
      users, setUsers, students, setStudents, grades, setGrades,
      attendance, setAttendance, fees, setFees, payments, setPayments,
      messages, setMessages, events, setEvents, meetings, setMeetings,
      homework, setHomework, behavior, setBehavior, gallery, setGallery,
      notifications, setNotifications, notify,
    }}>
      {children}
    </DataContext.Provider>
  )
}

export const useData = () => useContext(DataContext)
