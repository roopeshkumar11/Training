import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { Text, TouchableOpacity } from 'react-native';
import BottomNavBar, { NavTabKey } from '../src/components/BottomNavBar';

describe('BottomNavBar', () => {
  test('renders all 6 tabs and shows text label only for the active tab', async () => {
    const onSelectTab = jest.fn();
    let renderer!: ReactTestRenderer.ReactTestRenderer;

    await ReactTestRenderer.act(async () => {
      renderer = ReactTestRenderer.create(
        <BottomNavBar activeTab="dining" onSelectTab={onSelectTab} />,
      );
    });

    const tabs = renderer.root.findAllByType(TouchableOpacity);
    expect(tabs).toHaveLength(6);

    const selectedTabs = tabs.filter(
      tab => tab.props.accessibilityState?.selected === true,
    );
    expect(selectedTabs).toHaveLength(1);
    expect(selectedTabs[0].props.accessibilityLabel).toBe('Dining');

    const visibleLabels = renderer.root
      .findAllByType(Text)
      .map(node => node.props.children);
    expect(visibleLabels).toEqual(['Dining']);

    await ReactTestRenderer.act(async () => {
      renderer.unmount();
    });
  });

  test('calls onSelectTab with the pressed tab key', async () => {
    const onSelectTab = jest.fn<void, [NavTabKey]>();
    let renderer!: ReactTestRenderer.ReactTestRenderer;

    await ReactTestRenderer.act(async () => {
      renderer = ReactTestRenderer.create(
        <BottomNavBar activeTab="home" onSelectTab={onSelectTab} />,
      );
    });

    const trailsTab = renderer.root.findByProps({
      accessibilityLabel: 'Trails',
    });

    await ReactTestRenderer.act(async () => {
      trailsTab.props.onPress();
    });

    expect(onSelectTab).toHaveBeenCalledTimes(1);
    expect(onSelectTab).toHaveBeenCalledWith('trails');

    await ReactTestRenderer.act(async () => {
      renderer.unmount();
    });
  });
});
