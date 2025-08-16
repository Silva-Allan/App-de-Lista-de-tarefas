import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import Home from './Paginas/Home';
import TarefaList from './Paginas/tarefaList';
import AddTarefa from './formulario/tarefaForm';
import Calendario from './Paginas/calendario';
import Configuracoes from './Paginas/configuracoes';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
    
      <Tab.Navigator
        initialRouteName="Home"
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: '#000000',
          tabBarInactiveTintColor: '#fff',
          tabBarStyle: {
            backgroundColor: '#b304fa',
            borderTopWidth: 0.5,
            borderTopColor: '#ccc',
            height: 75,
            paddingBottom: 10,
            paddingTop: 5,
          },
          tabBarIcon: ({ color, size }) => {
            let iconName;

            if (route.name === 'Home') {
              iconName = 'home';
            } else if (route.name === 'Tarefas') {
              iconName = 'list';
            } else if (route.name === 'Calendario'){
              iconName = 'calendar'
            } else if (route.name === 'Adicionar') {
              iconName = 'add-circle';
            } else if (route.name === 'Configurações') {
              iconName = 'settings';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Home" component={Home} />
        <Tab.Screen name="Tarefas" component={TarefaList} />
        <Tab.Screen name="Calendario" component={Calendario} />
        <Tab.Screen name="Adicionar" component={AddTarefa} />
        <Tab.Screen name="Configurações" component={Configuracoes} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}