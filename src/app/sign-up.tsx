import { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { PwdField } from "@/components/pwd-field";
import { useAuth } from "@/context/auth";

const languages = [
    { code: "ENG", name: "English" },
    { code: "ESP", name: "Espanol" },
    { code: "FRE", name: "French" },
];

export default function SignUp() {
    const { signUp } = useAuth();
    const [email, setEmail] = useState("");
    const [pwd, setPwd] = useState("");
    const [confirmPwd, setConfirmPwd] = useState("");
    const [language, setLanguage] = useState("ENG");
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const isMismatch = confirmPwd.length > 0 && pwd !== confirmPwd;
    const isValid =
        email.includes("@") &&
        email.includes(".") &&
        pwd.length >= 8 &&
        pwd === confirmPwd;

    return (
        <SafeAreaView style={styles.screen}>
            <KeyboardAvoidingView
                style={styles.flex}
                behavior={Platform.OS === "ios" ? "padding" : undefined}
            >
                <ScrollView
                    contentContainerStyle={styles.content}
                    keyboardShouldPersistTaps="handled"
                >
                    <View style={styles.header}>
                        <Text style={styles.brand}>Trak</Text>
                        <View>
                            <Pressable
                                onPress={() => setIsMenuOpen(!isMenuOpen)}
                                hitSlop={12}
                                accessibilityRole="button"
                                accessibilityLabel="Change language"
                            >
                                <Text style={styles.muted}>{language}</Text>
                            </Pressable>
                            {isMenuOpen && (
                                <View style={styles.menu}>
                                    {languages.map((item) => (
                                        <Pressable
                                            key={item.code}
                                            style={styles.menuItem}
                                            accessibilityRole="button"
                                            onPress={() => {
                                                setLanguage(item.code);
                                                setIsMenuOpen(false);
                                            }}
                                        >
                                            <Text style={styles.muted}>{item.name}</Text>
                                        </Pressable>
                                    ))}
                                </View>
                            )}
                        </View>
                    </View>

                    <Text style={styles.title}>Create your account</Text>

                    <View style={styles.card}>
                        <View style={styles.field}>
                            <Text style={styles.label}>Work Email</Text>
                            <TextInput
                                style={styles.input}
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                                autoCapitalize="none"
                                autoComplete="email"
                                accessibilityLabel="Work Email"
                            />
                        </View>
                        <PwdField label="Password" value={pwd} onChangeText={setPwd} />
                        <PwdField
                            label="Confirm Password"
                            value={confirmPwd}
                            onChangeText={setConfirmPwd}
                        />
                        {isMismatch && <Text style={styles.error}>Passwords don't match</Text>}
                    </View>

                    <View style={styles.flex} />

                    <Pressable
                        style={[styles.button, !isValid && styles.buttonDisabled]}
                        disabled={!isValid}
                        onPress={signUp}
                        accessibilityRole="button"
                        accessibilityState={{ disabled: !isValid }}
                    >
                        <Text style={styles.buttonText}>Continue</Text>
                    </Pressable>
                    <Text style={styles.footer}>© 2026 Trak</Text>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: "#fafafe",
    },
    flex: {
        flex: 1,
    },
    content: {
        flexGrow: 1,
        paddingHorizontal: 20,
        paddingTop: 40,
        paddingBottom: 16,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 64,
        zIndex: 1,
    },
    brand: {
        fontSize: 17,
        fontWeight: "500",
        color: "#375dfb",
    },
    muted: {
        fontSize: 14,
        color: "#525866",
    },
    menu: {
        position: "absolute",
        top: 28,
        right: 0,
        width: 94,
        backgroundColor: "#fff",
        borderRadius: 8,
        boxShadow: "0 4px 16px rgba(0, 0, 0, 0.08)",
    },
    menuItem: {
        padding: 8,
    },
    title: {
        fontSize: 24,
        lineHeight: 32,
        fontWeight: "500",
        color: "#0a0d14",
        marginBottom: 24,
    },
    card: {
        backgroundColor: "#fff",
        borderRadius: 13,
        padding: 16,
        gap: 12,
    },
    field: {
        gap: 8,
    },
    label: {
        fontSize: 14,
        lineHeight: 20,
        color: "#868c98",
    },
    input: {
        height: 45,
        borderWidth: 1,
        borderColor: "#e2e4e9",
        borderRadius: 7,
        paddingHorizontal: 12,
        fontSize: 16,
    },
    error: {
        fontSize: 14,
        color: "#df1c41",
    },
    button: {
        height: 50,
        marginHorizontal: 16,
        marginTop: 24,
        borderRadius: 36,
        backgroundColor: "#375dfb",
        alignItems: "center",
        justifyContent: "center",
    },
    buttonDisabled: {
        backgroundColor: "#e2e4e9",
    },
    buttonText: {
        fontSize: 16,
        fontWeight: "500",
        color: "#fff",
    },
    footer: {
        marginTop: 21,
        textAlign: "center",
        fontSize: 14,
        color: "#525866",
    },
});