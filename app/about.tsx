import { Text, View, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

export default function About() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.emoji}>ℹ️</Text>
        <Text style={styles.heading}>About This App</Text>
        <Text style={styles.description}>
          This is a simple hello world app built with Expo and Convex. 
          It demonstrates basic navigation between screens and clean UI design.
        </Text>
        
        <View style={styles.features}>
          <Text style={styles.featureTitle}>Features:</Text>
          <Text style={styles.feature}>• Cross-platform (iOS, Android, Web)</Text>
          <Text style={styles.feature}>• File-based routing with Expo Router</Text>
          <Text style={styles.feature}>• Real-time backend with Convex</Text>
          <Text style={styles.feature}>• TypeScript for type safety</Text>
        </View>

        <TouchableOpacity 
          style={styles.button} 
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonText}>← Back to Home</Text>
        </TouchableOpacity>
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
    padding: 32,
    gap: 16,
  },
  emoji: {
    fontSize: 64,
    marginBottom: 8,
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    color: "#181818",
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    textAlign: "center",
    color: "#4D4D4D",
    lineHeight: 24,
    marginBottom: 24,
  },
  features: {
    alignItems: "flex-start",
    marginBottom: 32,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#181818",
    marginBottom: 12,
  },
  feature: {
    fontSize: 16,
    color: "#4D4D4D",
    marginBottom: 8,
    lineHeight: 22,
  },
  button: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    shadowColor: "#007AFF",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
});