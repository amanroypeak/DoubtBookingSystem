import { createContext ,useContext } from "react";
import { Teachers } from "../../assets/Use";

export const TeacherContext = createContext({Teachers})

export const TeacherContextProvider = TeacherContext.Provider

export default function useTeacher(){
    return useContext(TeacherContext)
}