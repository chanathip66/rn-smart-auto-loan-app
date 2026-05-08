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

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/input");
    }, 1800);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <Pressable
      style={styles.container}
      onPress={() => router.replace("/input")}
    >
      <Image
        source={require("../assets/logo/logo.png")}
        style={styles.logo}
        contentFit="contain"
      />
      <Text style={styles.title}>Smart Auto Loan</Text>
      <Text style={styles.subtitle}>วางแผนออกรถฉบับมือโปร</Text>
      <ActivityIndicator
        color="#94a3b8"
        size="small"
        style={styles.loader}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  logo: {
    width: 180,
    height: 180,
    marginBottom: 28,
  },
  title: {
    color: "#0f172a",
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: 0.3,
  },
  subtitle: {
    color: "#64748b",
    fontSize: 15,
    marginTop: 8,
  },
  loader: {
    marginTop: 36,
  },
});
