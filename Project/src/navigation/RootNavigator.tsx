import React from 'react';
import {
  BottomTabBarProps,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import BottomNavBar, { NavTabKey } from '../components/BottomNavBar';
import ChangeLanguageScreen from '../screens/ChangeLanguageScreen';
import EditProfileScreen from '../screens/EditProfileScreen';
import HomeScreen from '../screens/HomeScreen';
import SettingsScreen from '../screens/SettingsScreen';
import TermsPoliciesScreen from '../screens/TermsPoliciesScreen';
import WellnessScreen from '../screens/WellnessScreen';
import { RootTabParamList } from './types';

const Tab = createBottomTabNavigator<RootTabParamList>();

const ROUTE_TO_TAB_KEY: Partial<Record<keyof RootTabParamList, NavTabKey>> = {
  Home: 'home',
  Wellness: 'wellness',
};

const TAB_KEY_TO_ROUTE: Partial<Record<NavTabKey, keyof RootTabParamList>> = {
  home: 'Home',
  wellness: 'Wellness',
};

function CustomFloatingTabBar({
  state,
  insets,
  navigation,
}: BottomTabBarProps) {
  const currentRoute = state.routes[state.index].name as keyof RootTabParamList;
  if (
    currentRoute === 'Settings' ||
    currentRoute === 'EditProfile' ||
    currentRoute === 'ChangeLanguage' ||
    currentRoute === 'TermsPolicies'
  ) {
    return null;
  }

  const activeTab = ROUTE_TO_TAB_KEY[currentRoute] ?? 'home';
  const bottomOffset = Math.max(insets.bottom, 12);

  const handleSelectTab = (tab: NavTabKey) => {
    const targetRoute = TAB_KEY_TO_ROUTE[tab];
    if (!targetRoute) {
      return;
    }

    const event = navigation.emit({
      type: 'tabPress',
      target: state.routes.find(r => r.name === targetRoute)?.key,
      canPreventDefault: true,
    });

    if (!event.defaultPrevented && currentRoute !== targetRoute) {
      navigation.navigate(targetRoute);
    }
  };

  return (
    <BottomNavBar
      activeTab={activeTab}
      onSelectTab={handleSelectTab}
      bottomOffset={bottomOffset}
    />
  );
};

const renderCustomTabBar = (props: BottomTabBarProps) => (
  <CustomFloatingTabBar {...props} />
);

function RootNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      backBehavior="history"
      tabBar={renderCustomTabBar}
      screenOptions={{
        headerShown: false,
        animation: 'shift',
      }}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Wellness" component={WellnessScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
      <Tab.Screen name="EditProfile" component={EditProfileScreen} />
      <Tab.Screen name="ChangeLanguage" component={ChangeLanguageScreen} />
      <Tab.Screen name="TermsPolicies" component={TermsPoliciesScreen} />
    </Tab.Navigator>
  );
};

export default RootNavigator;
