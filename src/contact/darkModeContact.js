import { createContext, useReducer } from "react"

const INITIAL_STATE = {
    darkMode:false
}
export const DarkModeContext=createContext(INITIAL_STATE)

export const DarkModeContextProvider =({children})=>{
    const [state,dispatch] =useReducer(DarkModeContext,INITIAL_STATE);
    return(
        <DarkModeContext.Provider valu={{darkMode: state.darkMode,dispatch}}>
            {children}
        </DarkModeContext.Provider>
    )
};