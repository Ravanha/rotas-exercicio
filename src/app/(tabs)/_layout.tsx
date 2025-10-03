import { Tabs } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons'

export default function Layout(){
    return(
        <Tabs screenOptions={{headerShown: false,  tabBarActiveBackgroundColor: '#000', tabBarInactiveBackgroundColor: '#000'}} >
            <Tabs.Screen 
                name='home' 
                options={{
                    title: 'Datas', 
                    tabBarIcon: ({color}) => <MaterialIcons name='event' size={20} color={color} />
                }}
            />
           <Tabs.Screen 
                name='[id]/index' 
                options={{
                    tabBarButton: () => null, //para não aparecer
                    tabBarItemStyle: {flex: 0}//vai arrumar esteticamente
                }}
            />
            <Tabs.Screen 
                name='eraAtual' 
                options={{
                    title: 'Eternal Sunshine', 
                    tabBarIcon: ({color}) => <MaterialIcons name='wb-sunny' size={20} color={color} />
                }}
            />
        </Tabs>
    )
}