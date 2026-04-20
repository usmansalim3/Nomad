import { createContext, useEffect } from "react";
import { supabase } from "../utils/supabase";
import Config from "react-native-config";
import { Linking } from "react-native";

export interface SupabaseAuthContextType {
    signInWithEmailOTP: (email: string) => Promise<void>;
    signInWithGoogle: () => Promise<void>;
}

const SupabaseAuthContext = createContext<SupabaseAuthContextType | null>(null)

export const SupabaseAuthProvider = ({ children }: { children: React.ReactNode }) => {

    useEffect(() => {
        const sub = Linking.addEventListener('url', async ({ url }) => {
          const { data, error } = await supabase.auth.exchangeCodeForSession(url)
          console.log(data)
        })
      
        return () => sub.remove()
      }, [])

    async function signInWithEmailOTP(email: string) {
        try {
            const response = await supabase.auth.signInWithOtp({
                email
            })
            console.log(response)
        } catch (error) {
            console.error(error)
        }
    }

    async function signInWithGoogle() {
        try {
            const response = await supabase.auth.signInWithOAuth({
                provider: "google",
                options: {
                    redirectTo: Config.REDIRECT_URI
                }
            })
            console.log(response)
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <SupabaseAuthContext.Provider value={{
            signInWithEmailOTP,
            signInWithGoogle
        }}>
            {children}
        </SupabaseAuthContext.Provider>
    )
}
