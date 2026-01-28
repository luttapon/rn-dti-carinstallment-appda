import {
  View,
  Text,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Platform,
  Image,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { useState } from "react";
import React from "react";

const car = require("@/assets/images/car.png");

const Down_payment = [5, 10, 15, 20, 25, 30, 35];
const month_option = [24, 36, 48, 60, 72, 84];

export default function Input() {
  const [carPrice, setCarPrice] = useState("");
  const [downPayment, setDownPayment] = useState("");
  const [carmonth, setCarMonth] = useState(0);
  const [interestRate, setInterestRate] = useState("");
  const [carInstallment, setCarInstallment] = useState(0);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}>
      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
        <Image source={car} style={styles.carImage} />
        <View style={styles.inputContainer}>
          <Text style={{ fontFamily: "Kanit_700Bold", fontSize: 20 }}>
            คำนวนค่างวดรถ
          </Text>
          <Text style={styles.inputText}>ราคารถ (บาท)</Text>
          <TextInput
            placeholder="เช่น 800000 "
            keyboardType="numeric"
            style={styles.inputvalue}
            value={carPrice}
            onChangeText={setCarPrice}
          />
          <Text style={styles.inputText}>เลือกเงินดาวน์ (%)</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {Down_payment.map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.downpaymentButton,
                  downPayment === item.toString() &&
                    styles.downpaymentselectedButton,
                ]}
                onPress={() => setDownPayment(item.toString())}>
                <Text
                  style={[
                    styles.downpaymentlabel,
                    downPayment === item.toString() &&
                      styles.downpaymentlabelselected,
                  ]} onPress={() => setDownPayment(item.toString())}>
                  {item}%
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
          <Text style={styles.inputText}>ระยะเวลาผ่อน (งวด)</Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
            {month_option.map((item) => (
              <TouchableOpacity key={item} style={[styles.monthoption ,
                carmonth === item &&
                styles.monthoptionselected,]} onPress ={() => setCarMonth (item)} >
                <Text style={[styles.monthlabel , carmonth === item && styles.monthlabelselected]}  onPress ={() => setCarMonth (item)}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.inputText}>ดอกเบี้ย (% ต่อปี)</Text>
          <TextInput
            placeholder="เช่น 2.79 "
            keyboardType="numeric"
            style={styles.inputvalue}
            value={interestRate}
            onChangeText={setInterestRate}
          />
          <TouchableOpacity style={styles.calculateButton}>
            <Text style={styles.calculateButtonText}>คำนวณ</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  calculateButtonText: {
    fontFamily: "Kanit_600SemiBold",
    fontSize: 18,
    color: "white",
  },
  calculateButton: {
    backgroundColor: "#4c36c7",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },
  downpaymentButton: {
    backgroundColor: "#e0e0e0",
    padding: 10,
    margin: 5,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  downpaymentselectedButton: {
    backgroundColor: "#4c36c7",
    padding: 10,
    margin: 5,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  downpaymentlabel: {
    fontFamily: "Kanit_400Regular",
    fontSize: 16,
    color: "#333",
  },
  downpaymentlabelselected: {
    fontFamily: "Kanit_400Regular",
    fontSize: 16,
    color: "white",
  },
  monthoption: {
    backgroundColor: "#e0e0e0",
    padding: 10,
    margin: 5,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  monthoptionselected: {
    backgroundColor: "#4c36c7",
    padding: 10,
    margin: 5,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  monthlabel: {
    fontFamily: "Kanit_400Regular",
    fontSize: 16,
    color: "#333",
  },
  monthlabelselected: {
    fontFamily: "Kanit_400Regular",
    fontSize: 16,
    color: "white",
  },
  inputvalue: {
    fontFamily: "Kanit_400Regular",
    padding: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    marginBottom: 15,
    backgroundColor: "#f9f9f9",
  },
  inputText: {
    fontFamily: "Kanit_400Regular",
    fontSize: 16,
    color: "#333",
    marginBottom: 10,
  },

  inputContainer: {
    backgroundColor: "#ffffff",
    marginTop: -30,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 25,
  },
  carImage: {
    width: "100%",
    height: 250,
    resizeMode: "cover",
  },
});
