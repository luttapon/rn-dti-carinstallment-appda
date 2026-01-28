import { router } from "expo-router";
import React, { useEffect } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";

const carlogo = require("@/assets/images/carlogo.png");

export default function Index() {
  useEffect(() => {
    setTimeout(() => {
      router.replace("/input");
    }, 3000);
  }, []);
  return (
    <View style={styles.container}>
      <Image source={carlogo} style={styles.carlogo} />
      <Text style={styles.title}>Smart Auto Loan</Text>
      <Text style={styles.subtitle}>วางแผนออกรถฉบับบมือโปร</Text>
      <ActivityIndicator
        size="large"
        color="#ffffff"
        style={{ marginTop: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: "Kanit_700Bold",
    fontSize: 28,
    color: "white",
    marginBottom: 10,
  },
  subtitle: {
    fontFamily: "Kanit_400Regular",
    fontSize: 16,
    color: "white",
  },
  carlogo: {
    width: 200,
    height: 200,
    marginBottom: 20,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#4c36c7",
  },
});
