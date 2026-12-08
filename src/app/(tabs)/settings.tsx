import { Pressable, Text, View } from "react-native";
import { useAuth } from "@/context/auth";

export default function Settings() {
    const { signOut } = useAuth();

    return (
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
            <Pressable hitSlop={12} onPress={signOut} accessibilityRole="button">
                {/* <Text>Settings</Text> */}
                <Text>Sign Out</Text>
            </Pressable>
        </View>
    );
}
