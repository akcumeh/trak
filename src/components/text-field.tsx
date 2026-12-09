import { StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";

type Props = TextInputProps & {
    label: string;
};

export function TextField({ label, ...inputProps }: Props) {
    return (
        <View style={styles.field}>
            <Text style={styles.label}>{label}</Text>
            <TextInput
                style={[styles.input, inputProps.readOnly && styles.readOnly]}
                accessibilityLabel={label}
                {...inputProps}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    field: {
        flex: 1,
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
        color: "#0a0d14",
    },
    readOnly: {
        backgroundColor: "#f6f8fa",
    },
});