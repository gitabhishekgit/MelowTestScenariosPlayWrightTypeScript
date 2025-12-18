import { test, expect } from '@playwright/test';
import { TwoWayBookingFlowPageObject } from '../Pages/TwoWayridePage.ts';

test('Two way Booking page flow validation', async ({ page }) => {
    test.setTimeout(60_000);
    const twoWayBookingFlow =new TwoWayBookingFlowPageObject(page);
    await page.goto('https://droptaxie.in/');
    const expectedGpayPhone='+91 8248456661'
    const expectedcouponMessage='Promocode Only applicable for the advance and online payments';
    const summary=await twoWayBookingFlow.completeBookingtwoWay();
    expect(summary.pickup).toBe(summary.from);
    expect(summary.drop.replace(',', '')).toBe(summary.to.replace(',', ''));
    const expectedTax = (summary.fare * 5) / 100;
    expect(summary.tax).toBe(Math.round(expectedTax));
    expect(summary.total).toBe(summary.fare + summary.tax);
    expect(summary.Gpay).toBe(expectedGpayPhone);
    expect(summary.couponMsg).toBe(expectedcouponMessage);
    expect(summary.termCheck).toBeTruthy();

   
    
    


});