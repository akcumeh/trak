import * as SecureStore from "expo-secure-store";
import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState
} from "react";

type Auth = {
    token: string | null;
    isLoading: boolean;
    signUp: () => Promise<void>;
    signOut: () => Promise<void>;
};

const AuthContext = createContext<Auth | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [token, setToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        SecureStore.getItemAsync("session")
            .then(setToken)
            .finally(() => setIsLoading(false));
    }, []);

    const signUp = async () => {
        await SecureStore.setItemAsync("session", "fake-token");
        setToken("fake-token");
    };

    const signOut = async () => {
        await SecureStore.deleteItemAsync("session");
        setToken(null);
    };

    return(
        <AuthContext.Provider value={{ token, isLoading, signUp, signOut }}>
            {children}
        </AuthContext.Provider>
    );
};

export function useAuth() {
    const auth = useContext(AuthContext);

    if (!auth) {
        throw new Error("useAuth must be used inside AuthProvider");
    }

    return auth;
}