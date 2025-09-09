import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  Image,
  ActivityIndicator,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import UsageStats from "../nativeModules/usagestatsmodule";

type UsageStat = {
  packageName: string;
  appName: string;
  icon: string | null;
  usageTime: number;
};

const UsageStatScreen = () => {
  const [usageData, setUsageData] = useState<UsageStat[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const start = Date.now() - 24 * 60 * 60 * 1000;
      const now = Date.now();

      try {
        const stats = await UsageStats.getUsageStatsWithAppInfo(start, now);
        const sorted = [...stats].sort((a, b) => b.usageTime - a.usageTime);
        setUsageData(sorted);

        // 🔑 get userId from storage
        const userId = await AsyncStorage.getItem("userId");
        if (!userId) throw new Error("No user logged in");

        // optional: get token for auth
        const token = await AsyncStorage.getItem("authToken");

        const response = await fetch("http://10.0.2.2:8080/api/app-usage/bulk", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify(
            sorted.map((stat) => ({
              sessionId: 1, // TODO: real session ID
              userId: Number(userId),
              appName: stat.appName,
              appCategoryId: 2,
              websiteUrl: null,
              startTime: new Date(start).toISOString(),
              endTime: new Date(now).toISOString(),
              duration: stat.usageTime / 1000,
              activityType: "active",
            }))
          ),
        });

        if (!response.ok) {
          throw new Error(`Backend returned ${response.status}`);
        }

        console.log("✅ Usage stats synced for user", userId);
      } catch (err) {
        console.error("❌ Usage stats error:", err);
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const renderItem = ({ item }: { item: UsageStat }) => (
    <View style={styles.item}>
      {item.icon ? (
        <Image
          source={{ uri: `data:image/png;base64,${item.icon}` }}
          style={styles.icon}
        />
      ) : (
        <View style={styles.iconPlaceholder} />
      )}
      <View style={styles.textContainer}>
        <Text style={styles.appName}>{item.appName}</Text>
        <Text style={styles.packageName}>{item.packageName}</Text>
      </View>
      <Text style={styles.time}>
        {(item.usageTime / 1000 / 60).toFixed(1)} mins
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>App Usage - Last 24 hours</Text>
      {loading && <ActivityIndicator size="large" color="#007AFF" />}
      {error && <Text style={styles.error}>{error}</Text>}
      {!loading && !error && (
        <FlatList
          data={usageData}
          keyExtractor={(item) => item.packageName}
          renderItem={renderItem}
          ListEmptyComponent={
            <Text style={styles.noData}>No usage data available.</Text>
          }
        />
      )}
    </SafeAreaView>
  );
};

export default UsageStatScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 12, textAlign: "center" },
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: "#ccc",
  },
  icon: { width: 40, height: 40, marginRight: 12, borderRadius: 8 },
  iconPlaceholder: { width: 40, height: 40, marginRight: 12, backgroundColor: "#ccc", borderRadius: 8 },
  textContainer: { flex: 1 },
  appName: { fontSize: 16, fontWeight: "600" },
  packageName: { fontSize: 12, color: "#666" },
  time: { fontSize: 16, fontWeight: "600", color: "#007AFF" },
  error: { color: "red", fontSize: 16, marginVertical: 20, textAlign: "center" },
  noData: { fontSize: 16, fontStyle: "italic", textAlign: "center", marginTop: 20 },
});
