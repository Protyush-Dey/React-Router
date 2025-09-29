import { createContext , useContext } from "react";
const vlue = createContext("")
export const valueprovider = vlue.Provider;
export default function usetheme(){
    return useContext(vlue)
}