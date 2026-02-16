import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

//assets
import ArrowImg from "@/assets/images/arrow-forward.png";

const Welcome = () => {
    return (
        <View style={styles.main}>
            <Text style={styles.welcome}>Welcome</Text>
            <Text style={styles.description}>Press continue to proceed with login</Text>
            <Pressable style={styles.action}>
                <Text style={styles.continue}>Continue</Text>
                <View style={styles.circle}>
                    <Image source={ArrowImg} style={styles.circleContent} />
                </View>
            </Pressable>
        </View>
    );
};

const styles = StyleSheet.create({
    main: {
        position: "absolute",
        width: "100%",
        height: "35%",
        padding: 20,
        bottom: 0
    },
    welcome: {
        fontSize: 36,
        fontWeight: "bold",
    },
    description: {
        fontSize: 20,
        fontWeight: "400",
        color: "#aaa",
        marginTop: 16,
    },
    action: {
        flexDirection: "row",
        alignItems: "center",
        gap: 16,
        marginTop: "auto",
        alignSelf: "flex-end",
        marginBottom: 36
    },
    circle: {
        width: 48,
        height: 48,
        backgroundColor: "#ff8383",
        borderRadius: 24,
        padding: 10,
    },

    circleContent: {
        width: "100%",
        height: "100%",
        resizeMode: "contain"
    },

    continue: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#aaa",

    }
});


export default Welcome;
