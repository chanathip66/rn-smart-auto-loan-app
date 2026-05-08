import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/input");
    }, 1800);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.blobTop} />
      <View style={styles.blobBottom} />
      <View style={styles.blobAccent} />

      <Pressable style={styles.container} onPress={() => router.replace("/input")}>
        <View style={styles.content}>
          <View style={styles.logoBadge}>
            <View style={styles.logoHalo} />
            <Image
              source={require("../assets/logo/logo.png")}
              style={styles.logo}
              contentFit="contain"
            />
          </View>

          <Text style={styles.eyebrow}>SMART · AUTO · LOAN</Text>
          <Text style={styles.title}>คำนวณค่างวดรถ</Text>
          <Text style={styles.subtitle}>
            วางแผนการเงินก่อนออกรถ ฉบับมือโปร
          </Text>

          <View style={styles.divider} />

          <View style={styles.loaderRow}>
            <ActivityIndicator color="#2563eb" size="small" />
            <Text style={styles.loaderText}>กำลังเตรียมแอป…</Text>
          </View>
        </View>

        <Text style={styles.footer}>v1.0  ·  แตะที่หน้าจอเพื่อข้าม</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#f8fbff",
    overflow: "hidden",
  },
  blobTop: {
    position: "absolute",
    width: 360,
    height: 360,
    borderRadius: 360,
    backgroundColor: "#dbeafe",
    top: -140,
    right: -120,
    opacity: 0.9,
  },
  blobBottom: {
    position: "absolute",
    width: 320,
    height: 320,
    borderRadius: 320,
    backgroundColor: "#bfdbfe",
    bottom: -120,
    left: -100,
    opacity: 0.7,
  },
  blobAccent: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 120,
    backgroundColor: "#fef3c7",
    top: 120,
    left: -40,
    opacity: 0.6,
  },
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 28,
  },
  logoBadge: {
    width: 168,
    height: 168,
    borderRadius: 36,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#1d4ed8",
    shadowOpacity: 0.2,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
    elevation: 12,
    marginBottom: 28,
  },
  logoHalo: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 200,
    backgroundColor: "#3b82f6",
    opacity: 0.12,
  },
  logo: {
    width: 130,
    height: 130,
  },
  eyebrow: {
    color: "#2563eb",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 2,
    marginBottom: 8,
  },
  title: {
    color: "#0f172a",
    fontSize: 30,
    fontWeight: "900",
    letterSpacing: 0.3,
  },
  subtitle: {
    color: "#475569",
    fontSize: 15,
    marginTop: 10,
    textAlign: "center",
  },
  divider: {
    width: 56,
    height: 4,
    borderRadius: 4,
    backgroundColor: "#2563eb",
    opacity: 0.25,
    marginTop: 28,
  },
  loaderRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 24,
  },
  loaderText: {
    color: "#64748b",
    fontSize: 13,
    fontWeight: "500",
  },
  footer: {
    textAlign: "center",
    color: "#94a3b8",
    fontSize: 12,
    marginBottom: 24,
  },
});
