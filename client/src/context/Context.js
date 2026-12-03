import { createContext, useEffect, useReducer } from "react"
import Reducer from "./Reducer";

const INITIAL_STATE = {
    user: JSON.parse(localStorage.getItem("user")) || null,
    isFetching: false,
    error: false,
};

export const Context = createContext(INITIAL_STATE);

export const ContextProvider = ({ children }) => {
    const [state, dispatch] = useReducer(Reducer, INITIAL_STATE);

    // Persist the user to localStorage *synchronously* on every dispatch so a
    // full-page reload (login / logout / settings all call
    // window.location.replace) always reads the latest value. Writing only in
    // a post-render effect loses the race with the reload, leaving stale
    // (e.g. logged-out) data behind.
    const syncedDispatch = (action) => {
        const nextState = Reducer(state, action);
        localStorage.setItem("user", JSON.stringify(nextState.user));
        dispatch(action);
    };

    useEffect(() => {
        localStorage.setItem("user", JSON.stringify(state.user));
    }, [state.user]);

    return (
        <Context.Provider value={
            {
                user: state.user,
                isFetching: state.isFetching,
                error: state.error,
                dispatch: syncedDispatch,
            }}>
            {children}
        </Context.Provider>
    )
}
