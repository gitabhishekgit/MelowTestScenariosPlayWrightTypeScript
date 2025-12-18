import { Page, Locator } from '@playwright/test';

export interface TwoWayBookingSummary {
  pickup: string;
  drop: string;
  from: string;
  to: string;
  fare: number;
  tax: number;
  total: number;
  couponMsg:string;
  termCheck:boolean;
  Gpay: string;
  
}

export class TwoWayBookingFlowPageObject {
  readonly page: Page;
  readonly twowayLink:Locator;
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
  readonly fromdDateBox:Locator;
  readonly fromDateSelectCalander:Locator;
  readonly todateBox:Locator;
  readonly toDateSelectCalander:Locator;
  readonly AllCabsWithPrice:Locator;
  readonly gpay:Locator;
  readonly checkPromoBtn:Locator;
  readonly FuturePickupdateSelect:Locator;
  readonly couponErrorMsg:Locator;
  readonly termsCheckbox:Locator;


  constructor(page: Page) {
    this.page = page;
    this.twowayLink=page.locator('.nav.cfm-ul').getByRole('link',{name:'Two Way'});
    this.pickupLocation = page.locator('#txt_source_1');
    this.dropLocation   = page.locator('#txt_destination_1');
    this.BookingName=page.locator('#name');
    this.BookingEmail=page.locator('#email');
    this.BookingMobile=page.locator('#phone');
    this.PickUpAddress=page.locator('#pickup_addr');
    this.pickupTimeTextBox=page.locator('#pickup_time');
    this.pickupTimeClockHrs=page.locator('.mdtp__hour_holder .mdtp__digit[data-hour="2"] span');
    this.pickupTimeClockMinuts=page.locator('.mdtp__minute_holder .mdtp__digit[data-minute="10"] span');
    this.fromdDateBox=page.locator('#pickup_date');
    this.todateBox=page.locator('#dropoff_date');
    this.fromDateSelectCalander=page.locator('.bootstrap-datetimepicker-widget');
    this.toDateSelectCalander=page.locator('.bootstrap-datetimepicker-widget');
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
    this.gpay=page.getByRole('heading', { name: /gpay no/i });
    this.AllCabsWithPrice=page.locator('.row');
    this.checkPromoBtn=page.locator('#apply_btn');
    this.couponErrorMsg=page.locator('#coupon_result');
    this.termsCheckbox=page.locator('#book_terms');
    

  }
  async completeBookingtwoWay(): Promise<TwoWayBookingSummary> {
    await this.twowayLink.click();
    await this.pickupLocation.fill('Rathinam college');
    await this.page.keyboard.press('ArrowDown');
    await this.page.keyboard.press('Enter');
    await this.dropLocation.fill('SU');
    await this.page.keyboard.press('ArrowDown');
    await this.page.keyboard.press('ArrowDown');
    await this.page.keyboard.press('ArrowDown');
    await this.page.keyboard.press('Enter');
    await this.fromdDateBox.click();
    await this.fromDateSelectCalander.waitFor();
    await this.fromDateSelectCalander.locator('td.day:not(.disabled)', { hasText: '29' }).click();
    await this.todateBox.click();
    await this.toDateSelectCalander.locator('td.day:not(.disabled)', { hasText: '31' }).click();;

    const pickupText = await this.pickupLocation.inputValue();
    const dropText   = await this.dropLocation.inputValue();
    await this.searchCabBtn.click();
    const listOfCabsWithPrice=await this.AllCabsWithPrice.allInnerTexts();
    const combinedText = listOfCabsWithPrice.join('\n');
    const regex = /Rs\.\s*(\d+)\s*\n([^\n]+)/g;
    let match: string[] | null;
   while ((match = regex.exec(combinedText)) !== null) {
     const price = match[1];
     const carName = match[2].replace(/\/{2,}/g, '/').trim();
     console.log(`${carName} => ${price}`);
   }
    await this.bookNowBtn.last().click();
    const from = await this.fromRow.locator('td').nth(1).innerText();
    const to   = await this.toRow.locator('td').nth(1).innerText();
    const fareText  = await this.fareBeforeTaxRow.locator('td').nth(1).innerText();
    const taxText   = await this.taxRow.locator('td').nth(1).innerText();
    const totalText = await this.totalFareRow.locator('td').nth(1).innerText();
    await this.BookingName.fill("Abhishek");
    await this.BookingEmail.fill("Abvhi@gmail.com");
    await this.BookingMobile.fill("8765423221");
    await this.PickUpAddress.fill("2nd vanila St, mountain ");
    //this.page.pause();
    
    await this.pickupTimeTextBox.click();
    await this.pickupTimeClockHrs.click();
    await this.pickupTimeClockMinuts.click();
    await this.OkBtnOnClock.click();
    await this.checkPromoBtn.click();
    await this.termsCheckbox.waitFor({ state: 'visible' });
    await this.termsCheckbox.check();
    const isChecked = await this.termsCheckbox.isChecked();
    // await this.gpay.waitFor({state: 'visible'});
    const checkpromoErrorMessage=await this.couponErrorMsg.innerText();
    const GpayText=await this.gpay.innerText();
    await this.ConfirmBookingBtn.click();

    

    return {
      pickup: pickupText.replace(/,/g, '').trim(),
      drop: dropText,
      from,
      to,
      fare: Number(fareText.replace(/[^0-9.]/g, '')),
      tax: Number(taxText.replace(/[^0-9.]/g, '')),
      total: Number(totalText.replace(/[^0-9.]/g, '')),
      couponMsg:checkpromoErrorMessage,
      termCheck:isChecked,
      Gpay:GpayText.match(/\+?\d[\d\s]{9,}/)?.[0] || '',
      
    };
  }
}
