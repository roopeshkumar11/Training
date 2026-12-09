import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { IN_ROOM_DISHES } from '../src/data/dining';
import {
  InRoomCartProvider,
  useInRoomCart,
} from '../src/context/InRoomCartContext';

type CartValue = ReturnType<typeof useInRoomCart>;

async function renderCartHarness() {
  let cart!: CartValue;

  function Harness() {
    cart = useInRoomCart();
    return null;
  }

  let renderer!: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(async () => {
    renderer = ReactTestRenderer.create(
      <InRoomCartProvider>
        <Harness />
      </InRoomCartProvider>,
    );
  });

  return {
    getCart: () => cart,
    unmount: async () => {
      await ReactTestRenderer.act(async () => {
        renderer.unmount();
      });
    },
  };
}

describe('InRoomCartContext', () => {
  test('starts with an empty cart', async () => {
    const { getCart, unmount } = await renderCartHarness();

    expect(getCart().totalItems).toBe(0);
    expect(getCart().subtotal).toBe(0);
    expect(getCart().firstCartImage).toBeNull();
    expect(getCart().getQuantity(IN_ROOM_DISHES[0].id)).toBe(0);

    await unmount();
  });

  test('increments dishes, computes totals, and supports custom unitPrice', async () => {
    const firstDish = IN_ROOM_DISHES[0];
    const secondDish = IN_ROOM_DISHES[1];
    const { getCart, unmount } = await renderCartHarness();

    await ReactTestRenderer.act(async () => {
      getCart().incrementDish(firstDish.id);
    });
    await ReactTestRenderer.act(async () => {
      getCart().incrementDish(firstDish.id);
    });
    await ReactTestRenderer.act(async () => {
      getCart().incrementDish(secondDish.id, 700);
    });

    expect(getCart().getQuantity(firstDish.id)).toBe(2);
    expect(getCart().getQuantity(secondDish.id)).toBe(1);
    expect(getCart().totalItems).toBe(3);
    expect(getCart().subtotal).toBe(firstDish.price * 2 + 700);
    expect(getCart().firstCartImage).toBe(firstDish.image);

    await unmount();
  });

  test('decrements dish quantity and removes item when quantity reaches zero', async () => {
    const dish = IN_ROOM_DISHES[0];
    const { getCart, unmount } = await renderCartHarness();

    await ReactTestRenderer.act(async () => {
      getCart().incrementDish(dish.id);
    });
    await ReactTestRenderer.act(async () => {
      getCart().incrementDish(dish.id);
    });

    await ReactTestRenderer.act(async () => {
      getCart().decrementDish(dish.id);
    });
    expect(getCart().getQuantity(dish.id)).toBe(1);
    expect(getCart().totalItems).toBe(1);

    await ReactTestRenderer.act(async () => {
      getCart().decrementDish(dish.id);
    });
    expect(getCart().getQuantity(dish.id)).toBe(0);
    expect(getCart().totalItems).toBe(0);
    expect(getCart().subtotal).toBe(0);
    expect(getCart().firstCartImage).toBeNull();
    expect(getCart().items[dish.id]).toBeUndefined();

    // Decrementing a dish not in the cart is a safe no-op.
    await ReactTestRenderer.act(async () => {
      getCart().decrementDish(dish.id);
    });
    expect(getCart().totalItems).toBe(0);

    await unmount();
  });

  test('clearCart resets all items and totals', async () => {
    const { getCart, unmount } = await renderCartHarness();

    await ReactTestRenderer.act(async () => {
      getCart().incrementDish(IN_ROOM_DISHES[0].id);
      getCart().incrementDish(IN_ROOM_DISHES[2].id);
    });
    expect(getCart().totalItems).toBe(2);

    await ReactTestRenderer.act(async () => {
      getCart().clearCart();
    });

    expect(getCart().totalItems).toBe(0);
    expect(getCart().subtotal).toBe(0);
    expect(getCart().firstCartImage).toBeNull();
    expect(getCart().items).toEqual({});

    await unmount();
  });

  test('throws an error when useInRoomCart is used outside InRoomCartProvider', async () => {
    const consoleErrorSpy = jest
      .spyOn(console, 'error')
      .mockImplementation(() => {});

    let caughtError: Error | null = null;

    class TestErrorBoundary extends React.Component<
      { children: React.ReactNode },
      { hasError: boolean }
    > {
      state = { hasError: false };

      static getDerivedStateFromError(error: Error) {
        caughtError = error;
        return { hasError: true };
      }

      render() {
        return this.state.hasError ? null : this.props.children;
      }
    }

    function InvalidConsumer() {
      useInRoomCart();
      return null;
    }

    let renderer!: ReactTestRenderer.ReactTestRenderer;
    try {
      await ReactTestRenderer.act(async () => {
        renderer = ReactTestRenderer.create(
          <TestErrorBoundary>
            <InvalidConsumer />
          </TestErrorBoundary>,
        );
      });

      expect(caughtError).toBeInstanceOf(Error);
      expect(caughtError?.message).toBe(
        'useInRoomCart must be used inside InRoomCartProvider',
      );
    } finally {
      if (renderer) {
        await ReactTestRenderer.act(async () => {
          renderer.unmount();
        });
      }
      consoleErrorSpy.mockRestore();
    }
  });
});
