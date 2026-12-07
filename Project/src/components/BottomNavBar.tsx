import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  CalendarIcon,
  DiningIcon,
  HomeIcon,
  LodgeIcon,
  RouteIcon,
  WellnessIcon,
} from './Icons';

export type NavTabKey =
  | 'home'
  | 'calendar'
  | 'trails'
  | 'stay'
  | 'wellness'
  | 'dining';

interface BottomNavBarProps {
  activeTab: NavTabKey;
  onSelectTab: (tab: NavTabKey) => void;
  bottomOffset?: number;
}

const NAV_ITEMS: Array<{
  key: NavTabKey;
  label: string;
  renderIcon: (color: string) => React.ReactNode;
}> = [
  {
    key: 'home',
    label: 'Home',
    renderIcon: color => <HomeIcon color={color} size={18} />,
  },
  {
    key: 'calendar',
    label: 'Experiences',
    renderIcon: color => <CalendarIcon color={color} size={19} />,
  },
  {
    key: 'trails',
    label: 'Trails',
    renderIcon: color => <RouteIcon color={color} size={19} />,
  },
  {
    key: 'stay',
    label: 'Stay',
    renderIcon: color => <LodgeIcon color={color} size={19} />,
  },
  {
    key: 'wellness',
    label: 'Wellness',
    renderIcon: color => <WellnessIcon color={color} size={19} />,
  },
  {
    key: 'dining',
    label: 'Dining',
    renderIcon: color => <DiningIcon color={color} size={19} />,
  },
];

/** Floating pill navigation bar anchored to the bottom of the screen. */
function BottomNavBar({
  activeTab,
  onSelectTab,
  bottomOffset = 14,
}: BottomNavBarProps) {
  return (
    <View style={[styles.wrapper, { bottom: bottomOffset }]}>
      <View style={styles.bar}>
        {NAV_ITEMS.map(item => {
          const isActive = item.key === activeTab;
          const iconColor = isActive ? '#FFFFFF' : '#5D635C';

          return (
            <TouchableOpacity
              key={item.key}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              accessibilityLabel={item.label}
              activeOpacity={0.8}
              onPress={() => onSelectTab(item.key)}
              style={[styles.tabItem, isActive && styles.activeTabItem]}>
              {item.renderIcon(iconColor)}
              {isActive && <Text style={styles.activeLabel}>{item.label}</Text>}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 16,
    right: 16,
  },
  bar: {
    height: 62,
    borderRadius: 31,
    backgroundColor: '#EFEDE4',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
  },
  tabItem: {
    height: 46,
    minWidth: 42,
    paddingHorizontal: 10,
    borderRadius: 23,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  activeTabItem: {
    backgroundColor: '#2A3630',
    paddingHorizontal: 16,
  },
  activeLabel: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
});

export default BottomNavBar;
