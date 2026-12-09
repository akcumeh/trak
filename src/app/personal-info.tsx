import { router } from "expo-router";
import { SymbolView } from "expo-symbols";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { TextField } from "@/components/text-field";
import { useAuth } from "@/context/auth";
import { SelectField } from "@/components/select-field";
import { ImgUpload  } from "@/components/img-upload";

const titles = [
    "BU Director Value",
    "Tax Officer",
    "Accountant",
    "Trust Administrator",
    "Team Lead",
    "Manager TADC",
    "Software Engineer",
    "CFO",
    "CTO",
];

const locations = [
    "Lagos, Nigeria",
    "Abuja, Nigeria",
    "Port Harcourt, Nigeria",
];

export default function PersonalInfo() {
    const { signUp } = useAuth();
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [photo, setPhoto] = useState<string | null>(null)

    const isValid = firstName.trim() !== "" && lastName.trim() !== "";


    const [title, setTitle] = useState("");
    const [location, setLocation] = useState("");

    return (
        <SafeAreaView style={styles.screen}>
            <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
                <View style={styles.header}>
                    <Pressable
                        style={styles.back}
                        onPress={() => router.back()}
                        accessibilityRole="button"
                        accessibilityLabel="Go back"
                    >
                        <SymbolView
                            name={{ ios: "chevron.left", android: "chevron_left" }}
                            size={16}
                            tintColor="#525866"
                        />
                    </Pressable>
                    <Pressable onPress={signUp} hitSlop={12} accessibilityRole="button">
                        <Text style={styles.skip}>Skip Process</Text>
                    </Pressable>
                </View>

                <Text style={styles.step}>Step 1 of 2</Text>
                <Text style={styles.title}>Personal Information</Text>

                <View style={styles.card}>
                    <View style={styles.row}>
                        <TextField label="First Name" value={firstName} onChangeText={setFirstName} />
                        <TextField label="Last Name" value={lastName} onChangeText={setLastName} />
                    </View>
                    <View style={styles.row}>
                        <TextField label="Employee Type" value="Full Time" readOnly />
                        <TextField label="Employee ID" value="123456GD" readOnly />
                    </View>

                    {/* Image Uploader */}
                    <ImgUpload
                        label="Upload an image"
                        uri={photo}
                        onPick={setPhoto}
                    />

                    {/* list selection input field for Professional Title */}
                    <SelectField
                        label="Professional Title"
                        value={title}
                        options={titles}
                        onSelect={setTitle}
                    />
                    {/* list selection input field for Current Location */}
                    <SelectField
                        label="Current Location"
                        value={location}
                        options={locations}
                        onSelect={setLocation}
                    />
                </View>
                <View style={styles.spacer} />

                <Pressable
                    style={[styles.button, !isValid && styles.buttonDisabled]}
                    disabled={!isValid}
                    onPress={signUp}
                    accessibilityRole="button"
                    accessibilityState={{ disabled: !isValid }}
                >
                    <Text style={styles.buttonText}>Continue</Text>
                </Pressable>
                <Text style={styles.footer}>&copy; 2026 Trak</Text>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: "#fafafe",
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
        marginBottom: 40,
    },
    back: {
        width: 40,
        height: 40,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: "#e2e4e9",
        alignItems: "center",
        justifyContent: "center",
    },
    skip: {
        fontSize: 14,
        color: "#525866",
    },
    step: {
        fontSize: 14,
        color: "#868c98",
        marginBottom: 8,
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
    row: {
        flexDirection: "row",
        gap: 12,
    },
    spacer: {
        flex: 1,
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
