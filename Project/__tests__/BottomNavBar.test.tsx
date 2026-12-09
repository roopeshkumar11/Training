
import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { Text, TouchableOpacity } from 'react-native';
import BottomNavBar, { NavTabKey } from '../src/components/BottomNavBar';

describe('BottomNavBar', () => {

  test('renders 6 tabs and shows label only for active tab', async () => {
    const onSelectTab = jest.fn();

    let renderer: ReactTestRenderer.ReactTestRenderer;

    await ReactTestRenderer.act(async () => {
      renderer = ReactTestRenderer.create(
        <BottomNavBar
          activeTab="dining"
          onSelectTab={onSelectTab}
        />
      );
    });

    // Check total tabs
    const tabs = renderer!.root.findAllByType(TouchableOpacity);
    expect(tabs.length).toBe(6);

    // Check active tab
    const activeTab = tabs.filter(
      tab => tab.props.accessibilityState?.selected
    );

    expect(activeTab.length).toBe(1);
    expect(activeTab[0].props.accessibilityLabel).toBe('Dining');

    // Check visible text
    const labels = renderer!.root.findAllByType(Text);

    expect(labels.map(item => item.props.children)).toEqual(['Dining']);

    await ReactTestRenderer.act(async () => {
      renderer!.unmount();
    });
  });


  test('calls onSelectTab when a tab is pressed', async () => {
    const onSelectTab = jest.fn<void, [NavTabKey]>();

    let renderer: ReactTestRenderer.ReactTestRenderer;

    await ReactTestRenderer.act(async () => {
      renderer = ReactTestRenderer.create(
        <BottomNavBar
          activeTab="home"
          onSelectTab={onSelectTab}
        />
      );
    });

    const trailsTab = renderer!.root.findByProps({
      accessibilityLabel: 'Trails'
    });

    await ReactTestRenderer.act(async () => {
      trailsTab.props.onPress();
    });

    expect(onSelectTab).toHaveBeenCalledTimes(1);
    expect(onSelectTab).toHaveBeenCalledWith('trails');

    await ReactTestRenderer.act(async () => {
      renderer!.unmount();
    });
  });

});
