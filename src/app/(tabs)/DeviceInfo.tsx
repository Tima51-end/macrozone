import HandyInfo from "@/components/HandyInfo";
import { globalStyles } from "@/styles/global";
import { ScrollView, Text } from "react-native";


export default function DeviceInformation () {

    return (
        <ScrollView style={globalStyles.container}>
            <Text style={globalStyles.title}>Your Handy Information:</Text>
            <HandyInfo/>
        </ScrollView>
    );
}