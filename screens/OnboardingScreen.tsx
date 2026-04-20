import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { View } from "react-native";
import { AuthStackParamList } from "../navigators/AuthNavigator";

type props = NativeStackScreenProps<AuthStackParamList, "OnboardingScreen">

export default function OnboardingScreen({navigation, route}: props) {
    return (
        <View>
        </View>
    )
}