import React, { useState, useEffect } from "react";
import {
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ImageBackground,
} from "react-native";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../../firebase";
import { doc, getDoc } from "firebase/firestore";
import { openaiHeaders } from '../config/api';

const Loginscreen = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      setEmail("");
      setPassword("");
      setErrorMessage("");
    });

    return unsubscribe; // 컴포넌트 언마운트 시 리스너 제거
  }, [navigation]);

  const onHandleLogin = async () => {
    if (email !== "" && password !== "") {
      try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        console.log("Login success", userCredential.user.email);

        // Firestore에서 사용자 선택 기록 확인
        const userRef = doc(db, "users", email);
        const userDoc = await getDoc(userRef);
        
        if (userDoc.exists()) {
          const userData = userDoc.data();
          if (userData.selectedButton) {
            // 선택 기록이 있을 경우 Home 화면으로 바로 이동
            navigation.navigate("Home", { email: email, selectedButton: userData.selectedButton });
          } else {
            // 선택 기록이 없을 경우 SelectScreen으로 이동
            navigation.navigate("Select", { email: email });
          }
        } else {
          // 사용자 문서가 존재하지 않을 경우 SelectScreen으로 이동
          navigation.navigate("Select", { email: email });
        }
      } catch (error) {
        setErrorMessage("아이디 또는 비밀번호가 잘못 되었습니다.");
      }
    } else {
      setErrorMessage("아이디와 비밀번호를 입력해주세요.");
    }
  };

  return (
    <ImageBackground
      source={require("../../assets/image1.jpg")}
      style={styles.background}
      imageStyle={{ opacity: 0.0 }}
    >
      <KeyboardAvoidingView style={styles.container} behavior="padding">
        <Text style={styles.title}>Log into</Text>
        <Text style={styles.subtitle}>your account</Text>

        <TextInput
          style={[styles.input, styles.underlineInput]}
          placeholder="Email"
          placeholderTextColor="#aaa"
          autoCapitalize="none"
          keyboardType="email-address"
          textContentType="emailAddress"
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            setErrorMessage("");
          }}
        />
        <TextInput
          style={[styles.input, styles.underlineInput]}
          placeholder="Password"
          placeholderTextColor="#aaa"
          autoCapitalize="none"
          secureTextEntry={true}
          textContentType="password"
          value={password}
          onChangeText={(text) => {
            setPassword(text);
            setErrorMessage("");
          }}
        />

        {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}

        <TouchableOpacity style={styles.loginBtn} onPress={onHandleLogin}>
          <Text style={styles.btnText}>Log In</Text>
        </TouchableOpacity>

        <View style={styles.signupContainer}>
          <Text style={styles.rememberText}>Don't have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
            <Text style={styles.signupText}> Sign Up</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#333",
  },
  subtitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 40,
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
  loginBtn: {
    width: 290,
    backgroundColor: "#333",
    padding: 15,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 10,
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold",
  },
  signupContainer: {
    flexDirection: "row",
    marginTop: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  rememberText: {
    color: "#333",
    marginTop: -12,
  },
  signupText: {
    color: "#333",
    fontWeight: "bold",
    textDecorationLine: "underline",
    marginTop: -12,
  },
  errorText: {
    color: "red",
    fontSize: 14,
    marginTop: 6,
    marginBottom: 20,
    textAlign: "center",
  },
});

export default Loginscreen;
