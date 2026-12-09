import { SymbolView } from "expo-symbols";
import { useState } from "react";
import { FlatList, Modal, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useReducedMotion } from "react-native-reanimated";

type Props = {
    label: string;
    value: string;
    options: string[];
    onSelect: (option: string) => void;
};

/**
 * 
 * @param label the name of this form input, as shown to the user
 * @param value the variable this input fills in
 * @param options pass in an array of strings that will be displayed as the options to the user
 * @param onSelect callback when an option is picked (usually set[Value])
 * 
 * @returns a React Native list selection form input component
 */
export function SelectField({ label, value, options, onSelect }: Props) {
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState("");
    const reduceMotion = useReducedMotion();

    const matches = options.filter((option) =>
        option.toLowerCase().includes(query.toLowerCase())
    );

    const close = () => {
        setIsOpen(false);
        setQuery("");
    };

    return (
        <View style={styles.field}>
            <Text style={styles.label}>{label}</Text>
            <Pressable
                style={styles.box}
                onPress={() => setIsOpen(true)}
                accessibilityRole="button"
                accessibilityLabel={`${label}, ${value || "not selected"}`}
            >
                <Text style={value ? styles.value : styles.placeholder}>
                    {value || `Select ${label}`}
                </Text>
                <SymbolView
                    name={{ ios: "chevron.down", android: "keyboard_arrow_down" }}
                    size={14}
                    tintColor="#525866"
                />
            </Pressable>

            <Modal
                visible={isOpen}
                transparent
                animationType={reduceMotion ? "none" : "slide"}
                onRequestClose={close}
            >
                <View style={styles.backdrop}>
                    <View style={styles.sheet} accessibilityViewIsModal>
                        <View style={styles.sheetHeader}>
                            <Text style={styles.sheetTitle}>{label}</Text>
                            <Pressable
                                style={styles.close}
                                onPress={close}
                                accessibilityRole="button"
                                accessibilityLabel="Close"
                            >
                                <SymbolView
                                    name={{ ios: "xmark", android: "close" }}
                                    size={14}
                                    tintColor="#0a0d14"
                                />
                            </Pressable>
                        </View>
                        <TextInput
                            style={styles.search}
                            value={query}
                            onChangeText={setQuery}
                            placeholder="Search here"
                            accessibilityLabel={`Search ${label}`}
                        />
                        <FlatList
                            data={matches}
                            keyExtractor={(item) => item}
                            keyboardShouldPersistTaps="handled"
                            renderItem={({ item }) => (
                                <Pressable
                                    style={styles.option}
                                    accessibilityRole="button"
                                    onPress={() => {
                                        onSelect(item);
                                        close();
                                    }}
                                >
                                    <Text style={styles.value}>{item}</Text>
                                </Pressable>
                            )}
                        />
                    </View>
                </View>
            </Modal>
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
        justifyContent: "space-between",
        height: 45,
        borderWidth: 1,
        borderColor: "#e2e4e9",
        borderRadius: 7,
        paddingHorizontal: 12,
    },
    value: {
        fontSize: 14,
        color: "#0a0d14",
    },
    placeholder: {
        fontSize: 16,
        color: "#868c98",
    },
    backdrop: {
        flex: 1,
        justifyContent: "flex-end",
        backgroundColor: "rgba(10, 13, 20, 0.2)",
    },
    sheet: {
        height: "80%",
        backgroundColor: "#fff",
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 20,
    },
    sheetHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 12,
    },
    sheetTitle: {
        fontSize: 18,
        color: "#0a0d14",
    },
    close: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: "#f6f8fa",
        alignItems: "center",
        justifyContent: "center",
    },
    search: {
        height: 45,
        borderWidth: 1,
        borderColor: "#e2e4e9",
        borderRadius: 7,
        paddingHorizontal: 12,
        marginBottom: 8,
    },
    option: {
        paddingVertical: 20,
    },
});
