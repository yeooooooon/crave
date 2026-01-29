import {
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { createUserWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { auth, db } from "../../firebase";
import { doc, setDoc } from "firebase/firestore";
import { openaiHeaders } from '../config/api';

const Signupscreen = ({ navigation }) => {
  // Signup State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // Signup Function
  const onHandleSignup = async () => {
      if (name !== "" && email !== "" && password !== "") {
          try {
              const userCredential = await createUserWithEmailAndPassword(auth, email, password);
              const user = userCredential.user;

              // Firestore에 사용자 데이터 저장
              const userRef = doc(db, "users", user.uid);
              await setDoc(userRef, {
                  displayName: name,
                  email: email,
                  uid: user.uid,
                  createdAt: new Date().toUTCString(),
              });

              alert("회원가입 완료");
              navigation.navigate("Login"); // 회원가입 완료 시 로그인 화면으로 이동

          } catch (error) {
              if (error.code === "auth/email-already-in-use") {
                  setErrorMessage("이미 가입된 이메일입니다.");
              } else {
                  setErrorMessage(error.message);
              }
          }
      } else {
          setErrorMessage("모두 입력해주세요.");
      }
  };

  return (
      <View style={styles.background}>
          <KeyboardAvoidingView style={styles.container} behavior="padding">
              <Text style={styles.title}>Create an Account</Text>

              {/* Name Input */}
              <TextInput
                  style={[styles.input, styles.underlineInput]}
                  placeholder="Enter name"
                  placeholderTextColor="#aaa"
                  autoCapitalize="none"
                  textContentType="name"
                  value={name}
                  onChangeText={(text) => setName(text)}
              />

              {/* Email Input */}
              <TextInput
                  style={[styles.input, styles.underlineInput]}
                  placeholder="Enter email"
                  placeholderTextColor="#aaa"
                  keyboardType="email-address"
                  textContentType="emailAddress"
                  value={email}
                  onChangeText={(text) => setEmail(text)}
              />

              {/* Password Input */}
              <TextInput
                  style={[styles.input, styles.underlineInput]}
                  placeholder="Enter password(6글자 이상)"
                  placeholderTextColor="#aaa"
                  secureTextEntry={true}
                  textContentType="password"
                  value={password}
                  onChangeText={(text) => setPassword(text)}
              />

              {/* 오류 메시지 */}
              {errorMessage ? (
                  <Text style={styles.errorText}>{errorMessage}</Text>
              ) : null}

              {/* Signup Button */}
              <TouchableOpacity style={styles.signupBtn} onPress={onHandleSignup}>
                  <Text style={styles.btnText}>Sign Up</Text>
              </TouchableOpacity>

              <View style={styles.loginContainer}>
                  <Text style={styles.rememberText}>Already have an account?</Text>
                  <TouchableOpacity onPress={() => navigation.navigate("Login")}>
                      <Text style={styles.loginText}> Log In</Text>
                  </TouchableOpacity>
              </View>
          </KeyboardAvoidingView>
      </View>
  );
};

const styles = StyleSheet.create({
  background: {
      flex: 1,
      width: "100%",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#fff", // 배경색을 흰색으로 설정
  },
  title: {
      fontSize: 32,
      fontWeight: "bold",
      color: "#333",
      marginBottom: 40,
      textAlign: "center",
  },
  input: {
      width: 290,
      height: 40,
      marginBottom: 15,
      color: "#333",
      textAlign: "left",
  },
  underlineInput: {
      borderBottomWidth: 1,
      borderBottomColor: "#ccc",
  },
  signupBtn: {
      width: 290,
      backgroundColor: "#333",
      padding: 15,
      borderRadius: 30,
      alignItems: "center",
      marginBottom: 10,
      marginTop: 12,
  },
  btnText: {
      color: "#fff",
      fontWeight: "bold",
  },
  loginContainer: {
      flexDirection: "row",
      marginTop: 20,
      alignItems: "center",
      justifyContent: "center",
  },
  rememberText: {
      color: "#333",
      marginTop: -12,
  },
  loginText: {
      color: "#333",
      fontWeight: "bold",
      textDecorationLine: "underline",
      marginTop: -12,
  },
  errorText: {
      color: "red",
      fontSize: 14,
      marginTop: 6,
      marginBottom: 10,
      textAlign: "center",
  },
});

export default Signupscreen;
