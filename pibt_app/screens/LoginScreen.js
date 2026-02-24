import React from "react";
import { StyleSheet, Text, View } from 'react-native';

const LoginScreen = () => {
    return (
        <View>
            <Text>Tela de Login</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    gradient: {
        flex: 1
    },

  container: {
    flex: 1,
    //backgroundColor: '#ecefffff',
    //backgroundColor: '#F4F9FD',
    justifyContent: 'center',
    paddingHorizontal: 20
  },

  logoContainer: {
    alignItems: 'center',
    marginBottom: 24
  },

  logo: {
    width: 140,
    height: 140
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    elevation: 6, // Android
    shadowColor: '#000', // iOS
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0B3C5D',
    textAlign: 'center'
  },

  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 20
  },

  inputContainer: {
    paddingHorizontal: 0,
    marginBottom: 12
  },

  input: {
    fontSize: 16
  },

  loginButton: {
    backgroundColor: '#0288D1',
    borderRadius: 10,
    paddingVertical: 12,
    marginTop: 10
  },

  loginButtonText: {
    fontSize: 16,
    fontWeight: 'bold'
  },

  registerText: {
    color: '#00AEEF',
    marginTop: 8
  }
});

export default LoginScreen;