import { Image } from "expo-image";
import { Image as RNImage } from "react-native";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const BANNER = require("../assets/banner/banner.png");
const BANNER_META = RNImage.resolveAssetSource(BANNER);
const BANNER_RATIO =
  BANNER_META && BANNER_META.width
    ? BANNER_META.width / BANNER_META.height
    : 16 / 9;

const DOWN_PAYMENT_OPTIONS = [5, 10, 15, 20, 25];
const TERM_OPTIONS = [24, 36, 48, 60, 72];

export default function Input() {
  const [price, setPrice] = useState("");
  const [downPayment, setDownPayment] = useState<number>(20);
  const [term, setTerm] = useState<number>(48);
  const [interest, setInterest] = useState("");

  const handleCalculate = () => {
    // TODO: navigate to result screen
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Image
            source={BANNER}
            style={[styles.banner, { aspectRatio: BANNER_RATIO }]}
            contentFit="cover"
          />

          <View style={styles.card}>
            <Text style={styles.heading}>คำนวณค่างวดรถ</Text>

            <View style={styles.field}>
              <Text style={styles.label}>ราคารถ (บาท)</Text>
              <TextInput
                style={styles.input}
                placeholder="เช่น 850000"
                placeholderTextColor="#9ca3af"
                keyboardType="numeric"
                value={price}
                onChangeText={setPrice}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>เลือกเงินดาวน์ (%)</Text>
              <View style={styles.chipRow}>
                {DOWN_PAYMENT_OPTIONS.map((opt) => {
                  const active = downPayment === opt;
                  return (
                    <Pressable
                      key={opt}
                      onPress={() => setDownPayment(opt)}
                      style={[styles.chip, active && styles.chipActive]}
                    >
                      <Text
                        style={[
                          styles.chipText,
                          active && styles.chipTextActive,
                        ]}
                      >
                        {opt}%
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>ระยะเวลาผ่อน (งวด)</Text>
              <View style={styles.chipRow}>
                {TERM_OPTIONS.map((opt) => {
                  const active = term === opt;
                  return (
                    <Pressable
                      key={opt}
                      onPress={() => setTerm(opt)}
                      style={[styles.chip, active && styles.chipActive]}
                    >
                      <Text
                        style={[
                          styles.chipText,
                          active && styles.chipTextActive,
                        ]}
                      >
                        {opt}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>ดอกเบี้ย (% ต่อปี)</Text>
              <TextInput
                style={styles.input}
                placeholder="เช่น 2.59"
                placeholderTextColor="#9ca3af"
                keyboardType="decimal-pad"
                value={interest}
                onChangeText={setInterest}
              />
            </View>

            <Pressable style={styles.button} onPress={handleCalculate}>
              <Text style={styles.buttonText}>คำนวณค่างวด</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  scroll: {
    paddingBottom: 28,
  },
  banner: {
    width: "100%",
  },
  card: {
    flex: 1,
    backgroundColor: "#ffffff",
    marginTop: 0,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    paddingHorizontal: 22,
    paddingTop: 22,
    paddingBottom: 24,
  },
  heading: {
    fontSize: 22,
    fontWeight: "800",
    color: "#0f172a",
    marginBottom: 6,
  },
  field: {
    marginTop: 14,
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: "#0f172a",
    backgroundColor: "#ffffff",
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    backgroundColor: "#ffffff",
    minWidth: 60,
    alignItems: "center",
  },
  chipActive: {
    backgroundColor: "#0f172a",
    borderColor: "#0f172a",
  },
  chipText: {
    color: "#6b7280",
    fontSize: 14,
    fontWeight: "600",
  },
  chipTextActive: {
    color: "#ffffff",
  },
  button: {
    marginTop: 22,
    backgroundColor: "#2563eb",
    borderRadius: 999,
    paddingVertical: 15,
    alignItems: "center",
    shadowColor: "#2563eb",
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
});
