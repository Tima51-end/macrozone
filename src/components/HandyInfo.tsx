import * as Device from 'expo-device';
import { globalStyles } from "@/styles/global";
import { View, Text } from "react-native";

export default function HandyInfo() {

    return (
        < View style={globalStyles.deviceInfoConteiner}>
            <Text style={globalStyles.text}>Device model: {Device.modelName}</Text> 
            <Text style={globalStyles.text}>Device brand: {Device.brand}</Text>
            <Text style={globalStyles.text}>OS name: {Device.osName}</Text>
            <Text style={globalStyles.text}>OS version: {Device.osVersion}</Text>
        </View >
    );
}


