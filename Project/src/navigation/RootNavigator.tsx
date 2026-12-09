import React from 'react';
import {
  BottomTabBarProps,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import BottomNavBar, { NavTabKey } from '../components/BottomNavBar';
import { InRoomCartProvider } from '../context/InRoomCartContext';
import BookingConfirmedScreen from '../screens/BookingConfirmedScreen';
import BookingSummaryScreen from '../screens/BookingSummaryScreen';
import ChangeLanguageScreen from '../screens/ChangeLanguageScreen';
import ChatScreen from '../screens/ChatScreen';
import ComingSoonScreen from '../screens/ComingSoonScreen';
import DiningBookingSummaryScreen from '../screens/DiningBookingSummaryScreen';
import DiningDetailScreen from '../screens/DiningDetailScreen';
import DiningScreen from '../screens/DiningScreen';
import EditProfileScreen from '../screens/EditProfileScreen';
import ExperienceDetailScreen from '../screens/ExperienceDetailScreen';
import ExperiencesScreen from '../screens/ExperiencesScreen';
import FaqScreen from '../screens/FaqScreen';
import HomeScreen from '../screens/HomeScreen';
import InRoomDishDetailScreen from '../screens/InRoomDishDetailScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import OrderSummaryScreen from '../screens/OrderSummaryScreen';
import ReservationConfirmedScreen from '../screens/ReservationConfirmedScreen';
import SaijStoriesScreen from '../screens/SaijStoriesScreen';
import SelectDateTimeScreen from '../screens/SelectDateTimeScreen';
import SelectReservationDetailsScreen from '../screens/SelectReservationDetailsScreen';
import SettingsScreen from '../screens/SettingsScreen';
import TermsPoliciesScreen from '../screens/TermsPoliciesScreen';
import WellnessScreen from '../screens/WellnessScreen';
import { RootTabParamList } from './types';

const Tab = createBottomTabNavigator<RootTabParamList>();

const ROUTE_TO_TAB_KEY: Partial<Record<keyof RootTabParamList, NavTabKey>> = {
  Home: 'home',
  Experiences: 'calendar',
  Trails: 'trails',
  Stay: 'stay',
  Wellness: 'wellness',
  Dining: 'dining',
};

const TAB_KEY_TO_ROUTE: Partial<Record<NavTabKey, keyof RootTabParamList>> = {
  home: 'Home',
  calendar: 'Experiences',
  trails: 'Trails',
  stay: 'Stay',
  wellness: 'Wellness',
  dining: 'Dining',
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
    currentRoute === 'TermsPolicies' ||
    currentRoute === 'Faq' ||
    currentRoute === 'SaijStories' ||
    currentRoute === 'ExperienceDetail' ||
    currentRoute === 'SelectDateTime' ||
    currentRoute === 'BookingSummary' ||
    currentRoute === 'BookingConfirmed' ||
    currentRoute === 'Notifications' ||
    currentRoute === 'Chat' ||
    currentRoute === 'DiningDetail' ||
    currentRoute === 'SelectReservationDetails' ||
    currentRoute === 'DiningBookingSummary' ||
    currentRoute === 'ReservationConfirmed' ||
    currentRoute === 'InRoomDishDetail' ||
    currentRoute === 'OrderSummary'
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
    <InRoomCartProvider>
      <Tab.Navigator
        initialRouteName="Home"
        backBehavior="history"
        tabBar={renderCustomTabBar}
        screenOptions={{
          headerShown: false,
          animation: 'shift',
        }}>
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Experiences" component={ExperiencesScreen} />
        <Tab.Screen
          name="Trails"
          component={ComingSoonScreen}
          initialParams={{
            title: 'Trails',
            kind: 'trails',
            description:
              'Curated Jebel Jais mountain trails and guided routes are coming soon.',
          }}
        />
        <Tab.Screen
          name="Stay"
          component={ComingSoonScreen}
          initialParams={{
            title: 'Stay',
            kind: 'stay',
            description:
              'Mountain lodge details and stay services are coming soon.',
          }}
        />
        <Tab.Screen
          name="ExperienceDetail"
          component={ExperienceDetailScreen}
        />
        <Tab.Screen name="SelectDateTime" component={SelectDateTimeScreen} />
        <Tab.Screen name="BookingSummary" component={BookingSummaryScreen} />
        <Tab.Screen
          name="BookingConfirmed"
          component={BookingConfirmedScreen}
        />
        <Tab.Screen name="Wellness" component={WellnessScreen} />
        <Tab.Screen name="Dining" component={DiningScreen} />
        <Tab.Screen name="DiningDetail" component={DiningDetailScreen} />
        <Tab.Screen
          name="SelectReservationDetails"
          component={SelectReservationDetailsScreen}
        />
        <Tab.Screen
          name="DiningBookingSummary"
          component={DiningBookingSummaryScreen}
        />
        <Tab.Screen
          name="ReservationConfirmed"
          component={ReservationConfirmedScreen}
        />
        <Tab.Screen
          name="InRoomDishDetail"
          component={InRoomDishDetailScreen}
        />
        <Tab.Screen name="OrderSummary" component={OrderSummaryScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
        <Tab.Screen name="EditProfile" component={EditProfileScreen} />
        <Tab.Screen name="ChangeLanguage" component={ChangeLanguageScreen} />
        <Tab.Screen name="TermsPolicies" component={TermsPoliciesScreen} />
        <Tab.Screen name="Faq" component={FaqScreen} />
        <Tab.Screen name="SaijStories" component={SaijStoriesScreen} />
        <Tab.Screen name="Notifications" component={NotificationsScreen} />
        <Tab.Screen name="Chat" component={ChatScreen} />
      </Tab.Navigator>
    </InRoomCartProvider>
  );
}

export default RootNavigator;
