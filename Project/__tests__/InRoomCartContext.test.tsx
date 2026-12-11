import React from 'react';
import TestRenderer from 'react-test-renderer';
import { IN_ROOM_DISHES } from '../src/data/dining';
import {
  InRoomCartProvider,
  useInRoomCart,
} from '../src/context/InRoomCartContext';

let cart: ReturnType<typeof useInRoomCart>;

function TestComponent() {
  cart = useInRoomCart();
  return null;
}

async function createCart() {
  let renderer: TestRenderer.ReactTestRenderer;

  await TestRenderer.act(async () => {
    renderer = TestRenderer.create(
      <InRoomCartProvider>
        <TestComponent />
      </InRoomCartProvider>,
    );
  });

  return renderer!;
}

describe('InRoomCartContext', () => {
  test('starts empty', async () => {
    const renderer = await createCart();

    expect(cart.totalItems).toBe(0);
    expect(cart.subtotal).toBe(0);
    expect(cart.firstCartImage).toBeNull();

    await TestRenderer.act(async () => renderer.unmount());
  });

  test('adds, removes and clears dishes', async () => {
    const renderer = await createCart();
    const dish = IN_ROOM_DISHES[0];

    await TestRenderer.act(async () => {
      cart.incrementDish(dish.id);
      cart.incrementDish(dish.id);
    });

    expect(cart.getQuantity(dish.id)).toBe(2);
    expect(cart.totalItems).toBe(2);
    expect(cart.subtotal).toBe(dish.price * 2);

    await TestRenderer.act(async () => {
      cart.decrementDish(dish.id);
    });

    expect(cart.getQuantity(dish.id)).toBe(1);

    await TestRenderer.act(async () => {
      cart.clearCart();
    });

    expect(cart.totalItems).toBe(0);
    expect(cart.subtotal).toBe(0);
    expect(cart.items).toEqual({});

    await TestRenderer.act(async () => renderer.unmount());
  });

  test('throws outside provider', async () => {
    function InvalidComponent() {
      useInRoomCart();
      return null;
    }

    const result: { error: Error | null } = { error: null };

    class ErrorBoundary extends React.Component<
      React.PropsWithChildren,
      { hasError: boolean }
    > {
      state = { hasError: false };

      static getDerivedStateFromError(errorValue: Error) {
        result.error = errorValue;
        return { hasError: true };
      }

      render() {
        return this.state.hasError ? null : this.props.children;
      }
    }

    const consoleSpy = jest
      .spyOn(console, 'error')
      .mockImplementation(() => {});

    let renderer: TestRenderer.ReactTestRenderer | undefined;

    await TestRenderer.act(async () => {
      renderer = TestRenderer.create(
        <ErrorBoundary>
          <InvalidComponent />
        </ErrorBoundary>,
      );
    });

    expect(result.error).toBeInstanceOf(Error);

    await TestRenderer.act(async () => renderer?.unmount());
    consoleSpy.mockRestore();
  });
});
