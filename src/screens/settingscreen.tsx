import React, { useState } from "react";
import { View, Text, ScrollView, TextInput, Switch, StyleSheet, TouchableOpacity,Alert } from "react-native";
import { Picker } from "@react-native-picker/picker";

const SettingsScreen = ({ navigation }: any) => {
  // Profile state
  const [username, setUsername] = useState("JohnDoe");
  const [email, setEmail] = useState("john@example.com");
  const [dob, setDob] = useState("2000-01-15");
  const [timezone, setTimezone] = useState("Asia/Kolkata (IST)");

  // Notifications
  const [dailyDetox, setDailyDetox] = useState(true);
  const [focusAlerts, setFocusAlerts] = useState(false);
  const [moodReminders, setMoodReminders] = useState(true);

  // Preferences
  const [theme, setTheme] = useState("Light");
  const [language, setLanguage] = useState("English");

  // Privacy
  const [dataSharing, setDataSharing] = useState(true);
  const [locationTracking, setLocationTracking] = useState(false);

  const handleSave = () => {
    // handle save logic here
    console.log({
      username,
      email,
      dob,
      timezone,
      dailyDetox,
      focusAlerts,
      moodReminders,
      theme,
      language,
      dataSharing,
      locationTracking,
    });
    Alert.alert("Settings saved!");
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>⚙️ Settings</Text>

      {/* Profile */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Profile</Text>
        <TextInput
          style={styles.input}
          value={username}
          onChangeText={setUsername}
          placeholder="Username"
        />
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="Email"
          keyboardType="email-address"
        />
        <TextInput
          style={styles.input}
          value={dob}
          onChangeText={setDob}
          placeholder="YYYY-MM-DD"
        />
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={timezone}
            onValueChange={(itemValue) => setTimezone(itemValue)}
            style={styles.picker}
          >
            <Picker.Item label="Asia/Kolkata (IST)" value="Asia/Kolkata (IST)" />
            <Picker.Item label="America/New_York (EST)" value="America/New_York (EST)" />
            <Picker.Item label="America/Los_Angeles (PST)" value="America/Los_Angeles (PST)" />
            <Picker.Item label="Europe/London (GMT)" value="Europe/London (GMT)" />
            <Picker.Item label="Europe/Paris (CET)" value="Europe/Paris (CET)" />
            <Picker.Item label="Australia/Sydney (AEST)" value="Australia/Sydney (AEST)" />
          </Picker>
        </View>
      </View>

      {/* Notifications */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notifications</Text>
        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>Daily Detox</Text>
          <Switch value={dailyDetox} onValueChange={setDailyDetox} />
        </View>
        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>Focus Alerts</Text>
          <Switch value={focusAlerts} onValueChange={setFocusAlerts} />
        </View>
        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>Mood Reminders</Text>
          <Switch value={moodReminders} onValueChange={setMoodReminders} />
        </View>
      </View>

      {/* Preferences */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>
        <Text style={styles.label}>Theme</Text>
        <View style={styles.pickerContainer}>
          <Picker selectedValue={theme} onValueChange={(v) => setTheme(v)} style={styles.picker}>
            <Picker.Item label="Light" value="Light" />
            <Picker.Item label="Dark" value="Dark" />
            <Picker.Item label="System Default" value="System Default" />
          </Picker>
        </View>
        <Text style={styles.label}>Language</Text>
        <View style={styles.pickerContainer}>
          <Picker selectedValue={language} onValueChange={(v) => setLanguage(v)} style={styles.picker}>
            <Picker.Item label="English" value="English" />
            <Picker.Item label="Hindi" value="Hindi" />
            <Picker.Item label="Kannada" value="Kannada" />
            <Picker.Item label="Tamil" value="Tamil" />
          </Picker>
        </View>
      </View>

      {/* Privacy */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Privacy</Text>
        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>Allow anonymous data sharing for insights</Text>
          <Switch value={dataSharing} onValueChange={setDataSharing} />
        </View>
        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>Enable location-based detox suggestions</Text>
          <Switch value={locationTracking} onValueChange={setLocationTracking} />
        </View>
      </View>

      {/* Buttons */}
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.btnText}>Save Changes</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.homeBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.btnText}>Home</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa", padding: 20 },
  title: { fontSize: 24, fontWeight: "700", textAlign: "center", marginBottom: 20 },
  section: { marginBottom: 30, backgroundColor: "#fff", padding: 15, borderRadius: 15, shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 4, elevation: 4 },
  sectionTitle: { fontSize: 18, fontWeight: "700", marginBottom: 15, borderBottomWidth: 1, borderBottomColor: "#eee", paddingBottom: 8 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10, marginBottom: 12, backgroundColor: "#fff" },
  pickerContainer: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, marginBottom: 12, backgroundColor: "#fff" },
  picker: { height: 40, width: "100%" },
  label: { fontWeight: "600", marginBottom: 5 },
  switchRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  switchLabel: { flex: 1, fontSize: 14 },
  buttonRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 10 },
  saveBtn: { backgroundColor: "#007bff", paddingVertical: 10, paddingHorizontal: 20, borderRadius: 30 },
  homeBtn: { backgroundColor: "#28a745", paddingVertical: 10, paddingHorizontal: 20, borderRadius: 30 },
  btnText: { color: "#fff", fontWeight: "600", textAlign: "center" },
});
