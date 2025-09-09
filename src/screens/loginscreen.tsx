import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from "react-native";

const LoginScreen = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.formBox}>
        <Text style={styles.title}>{isLogin ? "Login" : "Register"}</Text>

        {!isLogin && (
          <View style={styles.inputBox}>
            <TextInput
              placeholder="Username"
              placeholderTextColor="#888"
              style={styles.input}
            />
          </View>
        )}

        <View style={styles.inputBox}>
          <TextInput
            placeholder="Email"
            placeholderTextColor="#888"
            style={styles.input}
            keyboardType="email-address"
          />
        </View>

        <View style={styles.inputBox}>
          <TextInput
            placeholder="Password"
            placeholderTextColor="#888"
            style={styles.input}
            secureTextEntry
          />
        </View>

        {isLogin && (
          <TouchableOpacity>
            <Text style={styles.forgotLink}>Forgot Password?</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity style={styles.btn}>
          <Text style={styles.btnText}>{isLogin ? "Login" : "Register"}</Text>
        </TouchableOpacity>

        <Text style={styles.orText}>── OR ──</Text>

        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.socialBtn}>
            <Text>G</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialBtn}>
            <Text>f</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialBtn}>
            <Text>X</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialBtn}>
            <Text>in</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.toggleRow}>
          <Text>
            {isLogin ? "Don't have an account?" : "Already have an account?"}
          </Text>
          <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
            <Text style={styles.toggleText}>
              {isLogin ? " Register" : " Login"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#CFF5FC",
    justifyContent: "center",
    alignItems: "center",
  },
  formBox: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#333",
  },
  inputBox: {
    marginVertical: 10,
  },
  input: {
    backgroundColor: "#eee",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: "#333",
  },
  forgotLink: {
    color: "#333",
    fontSize: 14,
    textAlign: "right",
    marginVertical: 10,
  },
  btn: {
    backgroundColor: "#95D7F0",
    borderRadius: 8,
    padding: 14,
    alignItems: "center",
    marginVertical: 10,
  },
  btnText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  orText: {
    textAlign: "center",
    marginVertical: 15,
    color: "#666",
    fontWeight: "600",
  },
  socialRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 15,
  },
  socialBtn: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginHorizontal: 8,
  },
  toggleRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 10,
  },
  toggleText: {
    color: "#6DD2E8",
    fontWeight: "bold",
  },
});
