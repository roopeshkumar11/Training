
import React from 'react';
import TestRenderer from 'react-test-renderer';
import { IN_ROOM_DISHES } from '../src/data/dining';
import {
  InRoomCartProvider,
  useInRoomCart,
} from '../src/context/InRoomCartContext';

// Get cart data for testing
let cart: ReturnType<typeof useInRoomCart>;

function TestComponent() {
  cart = useInRoomCart();
  return null;
}

// Render cart before testing
async function setupCart() {
  let renderer: TestRenderer.ReactTestRenderer;

  await TestRenderer.act(async () => {
    renderer = TestRenderer.create(
      <InRoomCartProvider>
        <TestComponent />
      </InRoomCartProvider>
    );
  });

  return renderer!;
}

describe('InRoomCartContext', () => {

  // Test 1: Empty cart
  test('starts with empty cart', async () => {
    const renderer = await setupCart();

    expect(cart.totalItems).toBe(0);
    expect(cart.subtotal).toBe(0);
    expect(cart.firstCartImage).toBeNull();
    expect(cart.getQuantity(IN_ROOM_DISHES[0].id)).toBe(0);

    await TestRenderer.act(async () => renderer.unmount());
  });


  // Test 2: Add dishes and calculate price
  test('adds dishes and calculates total price', async () => {
    const renderer = await setupCart();

    const firstDish = IN_ROOM_DISHES[0];
    const secondDish = IN_ROOM_DISHES[1];

    await TestRenderer.act(async () => {
      cart.incrementDish(firstDish.id);
      cart.incrementDish(firstDish.id);
      cart.incrementDish(secondDish.id, 700);
    });

    expect(cart.getQuantity(firstDish.id)).toBe(2);
    expect(cart.getQuantity(secondDish.id)).toBe(1);
    expect(cart.totalItems).toBe(3);
    expect(cart.subtotal).toBe(firstDish.price * 2 + 700);
    expect(cart.firstCartImage).toBe(firstDish.image);

    await TestRenderer.act(async () => renderer.unmount());
  });


  // Test 3: Remove dishes
  test('decreases quantity and removes dish at zero', async () => {
    const renderer = await setupCart();
    const dish = IN_ROOM_DISHES[0];

    await TestRenderer.act(async () => {
      cart.incrementDish(dish.id);
      cart.incrementDish(dish.id);
    });

    await TestRenderer.act(async () => {
      cart.decrementDish(dish.id);
    });

    expect(cart.getQuantity(dish.id)).toBe(1);
    expect(cart.totalItems).toBe(1);

    await TestRenderer.act(async () => {
      cart.decrementDish(dish.id);
    });

    expect(cart.getQuantity(dish.id)).toBe(0);
    expect(cart.totalItems).toBe(0);
    expect(cart.subtotal).toBe(0);
    expect(cart.firstCartImage).toBeNull();
    expect(cart.items[dish.id]).toBeUndefined();

    // Decrement when cart is empty
    await TestRenderer.act(async () => {
      cart.decrementDish(dish.id);
    });

    expect(cart.totalItems).toBe(0);

    await TestRenderer.act(async () => renderer.unmount());
  });


  // Test 4: Clear cart
  test('clears all cart items', async () => {
    const renderer = await setupCart();

    await TestRenderer.act(async () => {
      cart.incrementDish(IN_ROOM_DISHES[0].id);
      cart.incrementDish(IN_ROOM_DISHES[2].id);
    });

    expect(cart.totalItems).toBe(2);

    await TestRenderer.act(async () => {
      cart.clearCart();
    });

    expect(cart.totalItems).toBe(0);
    expect(cart.subtotal).toBe(0);
    expect(cart.firstCartImage).toBeNull();
    expect(cart.items).toEqual({});

    await TestRenderer.act(async () => renderer.unmount());
  });


  // Test 5: Check error without Provider
  test('throws error outside Provider', async () => {
    let error: Error | null = null;
    let renderer: TestRenderer.ReactTestRenderer | undefined;

    class ErrorBoundary extends React.Component<
      { children: React.ReactNode },
      { hasError: boolean }
    > {
      state = { hasError: false };

      static getDerivedStateFromError(err: Error) {
        error = err;
        return { hasError: true };
      }

      render() {
        return this.state.hasError ? null : this.props.children;
      }
    }

    function InvalidComponent() {
      useInRoomCart();
      return null;
    }

    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    try {
      await TestRenderer.act(async () => {
        renderer = TestRenderer.create(
          <ErrorBoundary>
            <InvalidComponent />
          </ErrorBoundary>
        );
      });

      expect(error).toBeInstanceOf(Error);
      expect(error?.message).toBe(
        'useInRoomCart must be used inside InRoomCartProvider'
      );
    } finally {
      if (renderer) {
        await TestRenderer.act(async () => renderer!.unmount());
      }

      consoleSpy.mockRestore();
    }
  });

});
