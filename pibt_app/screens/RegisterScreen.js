import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    Platform,
    TouchableOpacity,
    ScrollView,
    KeyboardAvoidingView
} from 'react-native';

import { Input, Button } from 'react-native-elements';
import { MaterialIcons } from '@expo/vector-icons';
import { RadioButton } from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';

import FormSection from '../components/FormSection';

const RegisterScreen = ({ navigation }) => {
    return (
        <View>
            <Text>Tela de Cadastro</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    ScrollContainer: {
        paddingHorizontal: 20,
        paddingTop: 32,
        paddingBottom: 40,
        backgroundColor: '#F4F9FD'
    },

    input: {
        paddingHorizontal: 0,
        marginBottom: 14
    },

    inputContainer: {
        borderBottomWidth: 1,
        borderBottomColor: '#D1D5DB'
    },

    radioGroup: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        paddingVertical: 4,
        paddingHorizontal: 4,
        elevation: 2
    }
});

export default RegisterScreen;