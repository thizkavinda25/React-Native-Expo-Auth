import React from "react";
import { Image, StyleSheet, View } from "react-native";

//assets
import LoginBg from '@/assets/images/bac.png';
//components
import Welcome from "@/components/authentication/Welcome";

function Authlayout() {
    return (
        <View style={styles.main}>
            <Image source={LoginBg} style={styles.logBG}></Image>
            <Welcome />
        </View>
    );
}

const styles = StyleSheet.create({
    main: {
        flex: 1,
        backgroundColor: "white",
    },
    logBG: {
        width: "100%",
        height: "70%",
        resizeMode: "cover",
    },
});
export default Authlayout;
