import { test, expect } from '@playwright/test';
import { FooterLinks } from '../Pages/FooterLinks';

test('Booking page footer link validation', async ({ page }) => {

const FooterNavigation=new FooterLinks(page);
const expectedLinks = [
    "Notices",
    "Terms & Conditions",
    "Privacy Policy",
    "Contact Us"
  ];
const expectedTermsandconditionText="Terms & Conditions" ;
const expectedPrivacyPolicyText="Privacy Policy" ;
const expectedContactText="Contact Us";
await page.goto('https://droptaxie.in/');
const summary = await FooterNavigation.getLinks();
await FooterNavigation.getLinks();
for (const link of expectedLinks) {
    expect(summary.resultList,`Footer link "${link}" is missing` ).toContain(link);
  }

const didScrollUp = await FooterNavigation.validateNoticeLink();
expect(didScrollUp).toBeTruthy();
const testTermCondition=await FooterNavigation.validateTermsAndConditionLink();
await Promise.all([expect(testTermCondition.url).toMatch(/term/i),
expect(testTermCondition.headerText).toMatch(expectedTermsandconditionText)]);

const testPrivacypolicy=await FooterNavigation.validatePrivacyLink();
await Promise.all([expect(testPrivacypolicy.url).toMatch(/privacy/i),
expect(testPrivacypolicy.headerText).toMatch(expectedPrivacyPolicyText)]);

const testContactUs=await FooterNavigation.validatContectUsLink();
await Promise.all([expect(testContactUs.url).toMatch(/contact/i),
expect(testContactUs.headerText).toMatch(expectedContactText)]);



});