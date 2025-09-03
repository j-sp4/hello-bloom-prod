import { Text, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.textContainer}>
          <Text style={styles.greeting}>👋</Text>
          <Text style={styles.heading}>Hello, World!</Text>
          <Text style={styles.subheading}>Welcome to your new app</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAFA",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
  },
  textContainer: {
    alignItems: "center",
    gap: 16,
  },
  greeting: {
    fontSize: 64,
    marginBottom: 8,
  },
  heading: {
    fontSize: 32,
    fontWeight: "700",
    textAlign: "center",
    color: "#1A1A1A",
    letterSpacing: -0.5,
  },
  subheading: {
    fontSize: 18,
    fontWeight: "400",
    textAlign: "center",
    color: "#6B7280",
    lineHeight: 24,
  },
});
