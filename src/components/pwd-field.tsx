import { SymbolView } from "expo-symbols";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

type Props = {
    label: string;
    value: string;
    onChangeText: (text: string) => void;
};

export function PwdField({ label, value, onChangeText }: Props) {
    const [isVisible, setIsVisible] = useState(false);

    return (
        <View style={styles.field}>
            <Text style={styles.label}>{label}</Text>
            <View style={styles.box}>
                <TextInput
                    style={styles.input}
                    value={value}
                    onChangeText={onChangeText}
                    secureTextEntry={!isVisible}
                    autoCapitalize="none"
                    autoComplete="new-password"
                    accessibilityLabel={label}
                />
                <Pressable
                    onPress={() => setIsVisible(!isVisible)}
                    hitSlop={12}
                    accessibilityRole="button"
                    accessibilityLabel={isVisible ? `Hide ${label}` : `Show ${label}`}
                >
                    <SymbolView
                        name={
                            isVisible
                                ? { ios: "eye.slash", android: "visibility_off" }
                                : { ios: "eye", android: "visibility" }
                        }
                        size={20}
                        tintColor="#525866"
                    />
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    field: {
        gap: 8,
    },
    label: {
        fontSize: 14,
        lineHeight: 20,
        color: "#868c98",
    },
    box: {
        flexDirection: "row",
        alignItems: "center",
        height: 45,
        borderWidth: 1,
        borderColor: "#e2e4e9",
        borderRadius: 7,
        paddingHorizontal: 12,
    },
    input: {
        flex: 1,
        fontSize: 16,
    },
});