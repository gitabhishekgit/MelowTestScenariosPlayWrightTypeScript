import { test, expect } from '@playwright/test';
import { BookingFlowPageObject } from '../Pages/BookingFlowPageObject';

test('Booking flow validation', async ({ page }) => {
  const bookingPage = new BookingFlowPageObject(page);

 await page.goto('https://droptaxie.in/');
 const summary = await bookingPage.completeBooking();
 expect(summary.pickup).toBe(summary.from);
 expect(summary.drop.replace(',', '')).toBe(summary.to.replace(',', ''));
 const expectedTax = (summary.fare * 5) / 100;
 expect(summary.tax).toBe(Math.round(expectedTax));
 expect(summary.total).toBe(summary.fare + summary.tax);
});
