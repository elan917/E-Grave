import { createContext, useContext, useReducer, useEffect } from 'react'

const RoomsContext = createContext()

const initialState = {
  rooms: [],
  currentRoom: null
}

function roomsReducer(state, action) {
  switch (action.type) {
    case 'SET_ROOMS':
      return { ...state, rooms: action.payload }
    case 'ADD_ROOM':
      return { ...state, rooms: [action.payload, ...state.rooms] }
    case 'REMOVE_ROOM':
      return { ...state, rooms: state.rooms.filter(r => r.id !== action.payload) }
    case 'SET_CURRENT_ROOM':
      return { ...state, currentRoom: action.payload }
    case 'CLEAR_CURRENT_ROOM':
      return { ...state, currentRoom: null }
    default:
      return state
  }
}

export function RoomsProvider({ children }) {
  const [state, dispatch] = useReducer(roomsReducer, initialState)

  useEffect(() => {
    const saved = localStorage.getItem('echoroom_rooms')
    if (saved) {
      try {
        const rooms = JSON.parse(saved)
        dispatch({ type: 'SET_ROOMS', payload: rooms })
      } catch (e) {
        console.warn('Failed to parse saved rooms')
      }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('echoroom_rooms', JSON.stringify(state.rooms))
  }, [state.rooms])

  const addRoom = (room) => dispatch({ type: 'ADD_ROOM', payload: room })
  const removeRoom = (id) => dispatch({ type: 'REMOVE_ROOM', payload: id })
  const setCurrentRoom = (room) => dispatch({ type: 'SET_CURRENT_ROOM', payload: room })
  const clearCurrentRoom = () => dispatch({ type: 'CLEAR_CURRENT_ROOM' })

  return (
    <RoomsContext.Provider value={{
      rooms: state.rooms,
      currentRoom: state.currentRoom,
      addRoom,
      removeRoom,
      setCurrentRoom,
      clearCurrentRoom
    }}>
      {children}
    </RoomsContext.Provider>
  )
}

export function useRooms() {
  const context = useContext(RoomsContext)
  if (!context) {
    throw new Error('useRooms must be used within a RoomsProvider')
  }
  return context
}
