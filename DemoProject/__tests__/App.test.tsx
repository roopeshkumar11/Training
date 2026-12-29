/**
 * @format
 */

import React from 'react';
import ReactTestRenderer, { ReactTestInstance } from 'react-test-renderer';
import App from '../App';

function getAllText(root: ReactTestInstance): string {
  const texts: string[] = [];
  const walk = (node: ReactTestInstance | string) => {
    if (typeof node === 'string') {
      texts.push(node);
      return;
    }
    if (node.children) {
      for (const child of node.children) {
        walk(child);
      }
    }
  };
  walk(root);
  return texts.join(' ');
}

function findByTestId(
  root: ReactTestInstance,
  testID: string,
): ReactTestInstance {
  const matches = root.findAll(
    (node) => node.props && node.props.testID === testID,
  );
  if (matches.length === 0) {
    throw new Error(`No element found with testID="${testID}"`);
  }
  return matches[0];
}

async function pressByTestId(root: ReactTestInstance, testID: string) {
  const el = findByTestId(root, testID);
  await ReactTestRenderer.act(async () => {
    el.props.onPress();
  });
}

describe('DemoProject End-to-End Flow Tests', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('Welcome screen terms toggle and navigation to Home + mood selection', async () => {
    let renderer!: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      renderer = ReactTestRenderer.create(<App />);
    });

    const root = renderer.root;
    expect(getAllText(root)).toContain('Create New Account');
    expect(getAllText(root)).toContain("I'm already a Member");

    await pressByTestId(root, 'welcome-terms-checkbox');
    expect(getAllText(root)).toContain('✓');

    await pressByTestId(root, 'welcome-create-account-btn');
    expect(getAllText(root)).toContain('Welcome Back');
    expect(getAllText(root)).toContain('Dr. Arshia!');
    expect(getAllText(root)).toContain('How are you feeling today?');

    await pressByTestId(root, 'home-mood-great');
    expect(getAllText(root)).toContain('Great');

    await ReactTestRenderer.act(async () => {
      renderer.unmount();
    });
  });

  test('Home -> TimerSetup -> ActiveMovement -> Breathing -> ProductDetail flow', async () => {
    let renderer!: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      renderer = ReactTestRenderer.create(<App />);
    });

    const root = renderer.root;
    await pressByTestId(root, 'welcome-login-btn');
    expect(getAllText(root)).toContain('Dr. Arshia!');

    await pressByTestId(root, 'home-energy-card');
    expect(getAllText(root)).toContain('Start');
    expect(getAllText(root)).toContain('Skip');

    await pressByTestId(root, 'timer-start-btn');
    expect(getAllText(root)).toContain('Full Body Movement');
    expect(getAllText(root)).toContain('Good Progress');

    await pressByTestId(root, 'active-timer-toggle');
    await pressByTestId(root, 'active-finish-btn');
    expect(getAllText(root)).toContain('Breathing');
    expect(getAllText(root)).toContain('Meditate for 30 minutes');

    await pressByTestId(root, 'breathing-pause-btn');
    expect(getAllText(root)).toContain('▶');

    await pressByTestId(root, 'breathing-skip-btn');
    expect(getAllText(root)).toContain('Aromatherapy Diffuser');
    expect(getAllText(root)).toContain('$39.99');

    await ReactTestRenderer.act(async () => {
      renderer.unmount();
    });
  });

  test('Home -> Sleep AudioPlayer -> Home -> Shop ProductDetail cart flow', async () => {
    let renderer!: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      renderer = ReactTestRenderer.create(<App />);
    });

    const root = renderer.root;
    await pressByTestId(root, 'welcome-create-account-btn');
    expect(getAllText(root)).toContain('Dr. Arshia!');

    await pressByTestId(root, 'home-sleep-card');
    expect(getAllText(root)).toContain('Calm');

    await pressByTestId(root, 'audio-play-pause-btn');
    expect(getAllText(root)).toContain('▶');

    await pressByTestId(root, 'audio-close-btn');
    expect(getAllText(root)).toContain('How are you feeling today?');

    await pressByTestId(root, 'home-tab-shop');
    expect(getAllText(root)).toContain('Aromatherapy Diffuser');

    await pressByTestId(root, 'product-favorite-btn');
    expect(getAllText(root)).toContain('♥');

    await pressByTestId(root, 'product-qty-plus');
    await pressByTestId(root, 'product-qty-plus');
    expect(getAllText(findByTestId(root, 'product-qty-value'))).toBe('2');

    await pressByTestId(root, 'product-qty-minus');
    expect(getAllText(findByTestId(root, 'product-qty-value'))).toBe('1');

    await pressByTestId(root, 'product-add-to-cart-btn');
    expect(getAllText(root)).toContain('Dr. Arshia!');

    await ReactTestRenderer.act(async () => {
      renderer.unmount();
    });
  });
});
