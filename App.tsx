import { StyleSheet } from 'react-native';
import { NavigationContainer } from "@react-navigation/native"
import { AppProvider } from './context/Context';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { IconSymbol } from './screens/ui/icon-symbol';
import PlayScreen from './screens/components/play-screen';
import SettingsScreen from './screens/components/settings';


export default function App() {
    const Tab = createBottomTabNavigator()
    return (
        <AppProvider >
            <NavigationContainer>
                <Tab.Navigator id={undefined}>
                    <Tab.Screen name='Jugar' component={PlayScreen} options={{
                        tabBarIcon: ({ color }) => <IconSymbol size={28} name="play.fill" color={color} />,
                    }} />
                    <Tab.Screen name='Ajustes' component={SettingsScreen} options={{
                        tabBarIcon: ({ color }) => <IconSymbol size={28} name="gearshape.fill" color={color} />,
                    }} />
                </Tab.Navigator>
            </NavigationContainer>
        </AppProvider>
    );
}



const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
});