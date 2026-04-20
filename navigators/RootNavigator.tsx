import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AuthStack from "../navigators/AuthNavigator"

const StackNavigator = createNativeStackNavigator();

export default function RootNavigator() {
    return (
        <StackNavigator.Navigator>
            <StackNavigator.Screen name="AuthStack" component={AuthStack} />
            {/* <StackNavigator.Screen name="MainStack" component={MainStack} /> */}
        </StackNavigator.Navigator>
    )
}