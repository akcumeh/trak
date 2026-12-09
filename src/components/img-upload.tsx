import * as ImgPicker from "expo-image-picker";
import { Image } from "expo-image";
import {
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";

type Props = {
    label: string;
    uri: string | null;
    onPick: (uri: string) => void;
}

export function ImgUpload({label, uri, onPick}: Props) {
    const pick = async () => {
        const result = await ImgPicker.launchImageLibraryAsync({
            mediaTypes: ["images"],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
        });

        if (!result.canceled) {
            onPick(result.assets[0].uri);
        }
    };

    return (
    
        <View style={styles.field}>

            <Text style={styles.label}>{label}</Text>

            <Pressable
                style={styles.box}
                onPress={pick}
                accessibilityRole="button"
                accessibilityLabel={uri ? `${label}, change image` : `${label}, choose an image`}
            >

                {uri ? (
                    <>
                        <Image source={{uri}} style={styles.thumb} />
                        <Text style={styles.change}>Change image</Text>
                    </>
                ) : (
                    <Text style={styles.hint}>+ Tap to upload image</Text>
                )}

        
            </Pressable>
        </View>
    )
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
        height: 125,
        borderWidth: 1,
        borderStyle: "dashed",
        borderColor: "#e2e4e9",
        borderRadius: 7,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
    },
    hint: {
        fontSize: 16,
        color: "#868c98",
    },
    picked: {
        flexDirection: "row",
        alignItems: "center",
        gap: 16,
    },
    thumb: {
        width: 70,
        height: 70,
        borderRadius: 7,
    },
    change: {
        fontSize: 14,
        color: "#375dfb",
    },
})