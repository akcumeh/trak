import { Stack } from "expo-router";
import { AuthProvider, useAuth } from "@/context/auth";

function RootNavigator() {
    const { token, isLoading } = useAuth();

    if (isLoading) {
        return null;
    }

    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Protected guard={!!token}>
                <Stack.Screen name="(tabs)" />
            </Stack.Protected>
            <Stack.Protected guard={!token}>
                <Stack.Screen name="sign-up" />
                <Stack.Screen name="personal-info" />
            </Stack.Protected>
        </Stack>
    )
}

export default function RootLayout() {
    return (
        <AuthProvider>
            <RootNavigator />
        </AuthProvider>
    );
}