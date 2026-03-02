"use client";

import {
  createContext,
  useContext,
  useReducer,
  type ReactNode,
  type Dispatch,
} from "react";
import type { BookingState, BookingAction } from "@/lib/types";

const initialState: BookingState = {
  origin: null,
  destination: null,
  date: null,
  selectedRoute: null,
  passengerCount: 1,
};

function bookingReducer(
  state: BookingState,
  action: BookingAction
): BookingState {
  switch (action.type) {
    case "SET_ORIGIN":
      return { ...state, origin: action.payload, selectedRoute: null };
    case "SET_DESTINATION":
      return { ...state, destination: action.payload, selectedRoute: null };
    case "SET_DATE":
      return { ...state, date: action.payload };
    case "SET_ROUTE":
      return { ...state, selectedRoute: action.payload };
    case "SET_PASSENGERS":
      return { ...state, passengerCount: action.payload };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

const BookingContext = createContext<BookingState>(initialState);
const BookingDispatchContext = createContext<Dispatch<BookingAction>>(() => {});

export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(bookingReducer, initialState);

  return (
    <BookingContext.Provider value={state}>
      <BookingDispatchContext.Provider value={dispatch}>
        {children}
      </BookingDispatchContext.Provider>
    </BookingContext.Provider>
  );
}

export function useBooking() {
  return useContext(BookingContext);
}

export function useBookingDispatch() {
  return useContext(BookingDispatchContext);
}
