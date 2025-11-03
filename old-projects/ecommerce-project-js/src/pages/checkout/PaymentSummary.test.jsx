import { it, expect, describe, vi, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router';
import userEvent from '@testing-library/user-event';
import axios from 'axios';
import { PaymentSummary } from './PaymentSummary';

vi.mock('axios');

describe('PaymentSummary component', () => {
  let paymentSummary;
  let loadCart;
  let user;

  beforeEach(() => {
    paymentSummary = {
      "totalItems": 2,
      "productCostCents": 3185,
      "shippingCostCents": 0,
      "totalCostBeforeTaxCents": 3185,
      "taxCents": 319,
      "totalCostCents": 3504
    };

    loadCart = vi.fn();
    user = userEvent.setup();
  });

  it('displays the correct details', async () => {
    render(
      <MemoryRouter>
        <PaymentSummary
          paymentSummary={paymentSummary}
          loadCart={loadCart}
        />
      </MemoryRouter>
    );

    expect(
      screen.getByText('Items (2):')
    ).toBeInTheDocument();

    expect(
      within(screen.getByTestId('payment-summary-product-cost'))
        .getByText('$31.85')
    ).toBeInTheDocument(); // 2 ways to do this, this and below ones

    expect(
      screen.getByTestId('payment-summary-shipping-cost')
    ).toHaveTextContent('$0.00')

    expect(
      screen.getByTestId('payment-summary-total-before-tax')
    ).toHaveTextContent('$31.85')

    expect(
      screen.getByTestId('payment-summary-tax')
    ).toHaveTextContent('$3.19')

    expect(
      screen.getByTestId('payment-summary-total')
    ).toHaveTextContent('$35.04')
  });

  it('places an order', async () => {

    function Location() {
      const location = useLocation();
      return <div data-testid="url-path">{location.pathname}</div>
    }

    render(
      <MemoryRouter>
        <PaymentSummary
          paymentSummary={paymentSummary}
          loadCart={loadCart}
        />
        <Location />
      </MemoryRouter>
    );

    const placeOrderButton = screen.getByTestId('place-order-button');
    await user.click(placeOrderButton);

    expect(axios.post).toHaveBeenCalledWith('/api/orders');
    expect(loadCart).toHaveBeenCalled();
    expect(screen.getByTestId('url-path')).toHaveTextContent('/orders');
  });
});

