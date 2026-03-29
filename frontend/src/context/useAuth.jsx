import { useContext } from "react";
import {AuthContext} from './AuthContext';
// 🔥 THIS goes OUTSIDE the component


export function useAuth() {
  return useContext(AuthContext);   //Usecontext reads data from nearest provider
}
