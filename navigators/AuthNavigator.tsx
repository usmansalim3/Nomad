import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "../screens/LoginScreen";
import OnboardingScreen from "../screens/OnboardingScreen";

export type AuthStackParamList = {
    LoginScreen: undefined;
    OnboardingScreen: undefined;
}

const AuthStack = createNativeStackNavigator<AuthStackParamList>();

export default function AuthNavigator() {
    return (
        <AuthStack.Navigator>
            <AuthStack.Screen name="LoginScreen" component={LoginScreen} />
            <AuthStack.Screen name="OnboardingScreen" component={OnboardingScreen} />
        </AuthStack.Navigator>
    )
}