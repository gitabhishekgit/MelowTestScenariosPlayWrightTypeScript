import { Page, Locator } from '@playwright/test';

export interface BookingSummary {
  pickup: string;
  drop: string;
  from: string;
  to: string;
  fare: number;
  tax: number;
  total: number;
}

export class BookingFlowPageObject {
  readonly page: Page;
  readonly pickupLocation: Locator;
  readonly dropLocation: Locator;
  readonly searchCabBtn: Locator;
  readonly bookNowBtn: Locator;
  readonly OkBtnOnClock:Locator;
  readonly ConfirmBookingBtn:Locator;
  readonly fromRow: Locator;
  readonly toRow: Locator;
  readonly fareBeforeTaxRow: Locator;
  readonly taxRow: Locator;
  readonly totalFareRow: Locator;
  readonly BookingName:Locator;
  readonly BookingEmail:Locator;
  readonly BookingMobile:Locator;
  readonly PickUpAddress:Locator;
  readonly pickupTimeTextBox:Locator;
  readonly pickupTimeClockHrs:Locator;
  readonly pickupTimeClockMinuts:Locator;
  readonly pickupdDateBox:Locator;
  readonly AllCabsWithPrice:Locator;
  readonly FuturePickupdateSelect:Locator;


  constructor(page: Page) {
    this.page = page;
    this.pickupLocation = page.locator('#txt_source');
    this.dropLocation   = page.locator('#txt_destination');
    this.BookingName=page.locator('#name');
    this.BookingEmail=page.locator('#email');
    this.BookingMobile=page.locator('#phone');
    this.PickUpAddress=page.locator('#pickup_addr');
    this.pickupTimeTextBox=page.locator('#pickup_time');
    this.pickupTimeClockHrs=page.locator('.mdtp__hour_holder .mdtp__digit[data-hour="2"] span');
    this.pickupTimeClockMinuts=page.locator('.mdtp__minute_holder .mdtp__digit[data-minute="10"] span');
    this.pickupdDateBox=page.locator('#one-way-form input[name="pickup_date"]');
    this.FuturePickupdateSelect=page.locator('.bootstrap-datetimepicker-widget');
    this.searchCabBtn = page.getByRole('button', { name: 'Search Cabs' });
    this.bookNowBtn   = page.locator('.btn.btn-main.bg-btn.bg-btn2.block-80');
    this.ConfirmBookingBtn=page.locator('button.submit.tm-button');
    this.OkBtnOnClock=page.locator('.mdtp__button.ok');
    const table = page.locator('table.table.table-bordered');
    this.fromRow = table.locator('tr', {has: page.locator('td', { hasText: 'From:' })});
    this.toRow = table.locator('tr', {has: page.locator('td', { hasText: 'To:' })});
    this.fareBeforeTaxRow = table.locator('tr', {has: page.locator('td', { hasText: 'Fare' })});
    this.taxRow = table.locator('tr', {has: page.locator('td', { hasText: 'Tax' })});
    this.totalFareRow = table.locator('tr', { has: page.locator('td', { hasText: 'Total Fare' })});
    this.AllCabsWithPrice=page.locator('.row');
    

  }
  async completeBooking(): Promise<BookingSummary> {
    
    await this.pickupLocation.fill('Rathinam college');
    await this.page.keyboard.press('ArrowDown');
    await this.page.keyboard.press('Enter');
    await this.dropLocation.fill('GA');
    await this.page.keyboard.press('ArrowDown');
    await this.page.keyboard.press('ArrowDown');
    await this.page.keyboard.press('Enter');
    await this.pickupdDateBox.click();
    await this.FuturePickupdateSelect.waitFor();
    await this.FuturePickupdateSelect.locator('td.day:not(.disabled)', { hasText: '25' }).click();

    const pickupText = await this.pickupLocation.inputValue();
    const dropText   = await this.dropLocation.inputValue();
    await this.searchCabBtn.click();
    const listOfCabsWithPrice=await this.AllCabsWithPrice.allInnerTexts();
    const combinedText = listOfCabsWithPrice.join('\n');
    const regex = /Rs\.\s*(\d+)\s*\n([^\n]+)/g;
    let match;
  while ((match = regex.exec(combinedText)) !== null) {
  const price = match[1];
  const carName = match[2].replace(/\/{2,}/g, '/').trim();
  console.log(`${carName} => ${price}`);
}
    await this.bookNowBtn.first().click();
    const from = await this.fromRow.locator('td').nth(1).innerText();
    const to   = await this.toRow.locator('td').nth(1).innerText();
    const fareText  = await this.fareBeforeTaxRow.locator('td').nth(1).innerText();
    const taxText   = await this.taxRow.locator('td').nth(1).innerText();
    const totalText = await this.totalFareRow.locator('td').nth(1).innerText();
    await this.BookingName.fill("Abhishek");
    await this.BookingEmail.fill("Abvhi@gmail.com");
    await this.BookingMobile.fill("8765423221");
    await this.PickUpAddress.fill("2nd vanila St, mountain ");
    await this.pickupTimeTextBox.click();
    await this.pickupTimeClockHrs.click();
    await this.pickupTimeClockMinuts.click();
    await this.OkBtnOnClock.click();
    await this.ConfirmBookingBtn.click();

    

    return {
      pickup: pickupText.replace(/,/g, '').trim(),
      drop: dropText,
      from,
      to,
      fare: Number(fareText.replace(/[^0-9.]/g, '')),
      tax: Number(taxText.replace(/[^0-9.]/g, '')),
      total: Number(totalText.replace(/[^0-9.]/g, '')),
    };
  }
}
