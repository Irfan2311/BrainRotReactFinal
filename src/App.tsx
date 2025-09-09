// import React, { useEffect, useState } from 'react';
// import { View, Text, FlatList, StyleSheet, SafeAreaView, Image, ActivityIndicator } from 'react-native';
// import UsageStats from './android/app/src/nativeModules/usagestatsmodule';

// type UsageStat = {
//   packageName: string;
//   appName: string;
//   icon: string | null;
//   usageTime: number;
// };

// const App = () => {
//   const [usageData, setUsageData] = useState<UsageStat[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

// useEffect(() => {
//   const start = Date.now() - 24 * 60 * 60 * 1000; // last 24 hours
//   const now = Date.now();

//   UsageStats.getUsageStatsWithAppInfo(start, now)
//     .then(async (data: UsageStat[]) => {
//       const sorted = [...data].sort((a, b) => b.usageTime - a.usageTime);
//       setUsageData(sorted);
//       setLoading(false);

//       try {
//         const response = await fetch("http://10.0.2.2:8080/api/app-usage/bulk", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(
//             sorted.map((stat) => ({
//               sessionId: 1,   // TODO: replace with real sessionId
//               userId: 1,      // TODO: replace with logged-in userId
//               appName: stat.appName,
//               appCategoryId: 2, // TODO: fetch from backend if required
//               websiteUrl: null,
//               startTime: new Date(start).toISOString(),
//               endTime: new Date(now).toISOString(),
//               duration: stat.usageTime / 1000, // seconds
//               activityType: "active",
//             }))
//           ),
//         });

//         if (!response.ok) {
//           throw new Error(`Backend returned ${response.status}`);
//         }

//         console.log("Batch upload successful");
//       } catch (e) {
//         console.error("Failed to sync batch with backend:", e);
//         setError("Failed to sync with server.");
//       }
//     })
//     .catch((err: unknown) => {
//       setLoading(false);
//       if (err instanceof Error) setError(err.message);
//       else if (typeof err === "string") setError(err);
//       else setError("Unknown error occurred");
//     });
// }, []);

//   const renderItem = ({ item }: { item: UsageStat }) => (
//     <View style={styles.item}>
//       {item.icon ? (
//         <Image source={{ uri: `data:image/png;base64,${item.icon}` }} style={styles.icon} />
//       ) : (
//         <View style={styles.iconPlaceholder} />
//       )}
//       <View style={styles.textContainer}>
//         <Text style={styles.appName}>{item.appName}</Text>
//         <Text style={styles.packageName}>{item.packageName}</Text>
//       </View>
//       <Text style={styles.time}>{(item.usageTime / 1000 / 60).toFixed(1)} mins</Text>
//     </View>
//   );

//   return (
//     <SafeAreaView style={styles.container}>
//       <Text style={styles.title}>App Usage - Last 24 hours</Text>
//       {loading && <ActivityIndicator size="large" color="#007AFF" />}
//       {error && <Text style={styles.error}>{error}</Text>}
//       {!loading && !error && (
//         <FlatList
//           data={usageData}
//           keyExtractor={(item) => item.packageName}
//           renderItem={renderItem}
//           ListEmptyComponent={<Text style={styles.noData}>No usage data available.</Text>}
//         />
//       )}
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 16, backgroundColor: '#fff' },
//   title: { fontSize: 24, fontWeight: 'bold', marginBottom: 12, textAlign: 'center' },
//   item: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderColor: '#ccc' },
//   icon: { width: 40, height: 40, marginRight: 12, borderRadius: 8 },
//   iconPlaceholder: { width: 40, height: 40, marginRight: 12, backgroundColor: '#ccc', borderRadius: 8 },
//   textContainer: { flex: 1 },
//   appName: { fontSize: 16, fontWeight: '600' },
//   packageName: { fontSize: 12, color: '#666' },
//   time: { fontSize: 16, fontWeight: '600', color: '#007AFF' },
//   error: { color: 'red', fontSize: 16, marginVertical: 20, textAlign: 'center' },
//   noData: { fontSize: 16, fontStyle: 'italic', textAlign: 'center', marginTop: 20 },
// });

// export default App;
import React from "react";
import AppNavigator from "./navigation/AppNavigator";

export default function App() {
  return <AppNavigator />;
}
