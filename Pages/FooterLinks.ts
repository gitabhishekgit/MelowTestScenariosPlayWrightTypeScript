import { Page, Locator } from '@playwright/test';
import { promises } from 'dns';

export interface footerSummary {
    resultList: string[];
   
  }

export class FooterLinks {
    readonly page:Page;
    readonly AllConetent:Locator;
    readonly  NoticeLink:Locator;
    readonly TermsAndConditionsLink:Locator;
    readonly PrivacyLink:Locator;
    readonly contact:Locator;
    readonly TermsandConditionHeaderText:Locator;
    readonly PrivacyPageText:Locator;
    readonly contactUsPageText:Locator;
    
    


    constructor(page:Page)
    {
        this.page=page;
        this.AllConetent=page.locator('.footerlist.mt10');
        this.NoticeLink=page.getByRole('link', { name: 'Notices' });
        this.TermsAndConditionsLink=page.getByRole('link', { name: ' Terms & Conditions ' });
        this.PrivacyLink=page.getByRole('link', { name: 'Privacy Policy' });
        this.contact=page.locator('.footerlist.mt10').getByRole('link', { name: 'Contact Us  ' });
        this.TermsandConditionHeaderText=page.getByRole('heading', { name: 'Terms & Conditions' });
        this.PrivacyPageText=page.getByRole('heading',{name:'Privacy Policy'});
        this.contactUsPageText=page.getByRole('heading',{name:'Contact us'});
    } 
    async getLinks(): Promise<footerSummary>
    {   await this.AllConetent.scrollIntoViewIfNeeded();
        const allcontentText= await this.AllConetent.allInnerTexts();
       //const resultList=allcontentText.map(text => text.replace(/\n/g, ','))
       const resultList = allcontentText.flatMap(text => text.split(/\n|,/)) .map(link => link.trim()).filter(Boolean);
        console.log(resultList);
        


        
        return {
        resultList,
        
        };
    }

     async validateNoticeLink():Promise<boolean>{
        const beforeUrl = this.page.url();
        await this.NoticeLink.click();
        await this.page.waitForTimeout(200);
        const afterUrl = this.page.url();
        return beforeUrl !== afterUrl;

      }

    async validateTermsAndConditionLink():Promise<{ url: string; headerText: string }>{
        await this.TermsAndConditionsLink.click();
        await this.page.waitForLoadState('networkidle');
        const urlTxt=this.page.url();
        const HeaderText=await this.TermsandConditionHeaderText.innerText();
        return{
            url:urlTxt,
            headerText:HeaderText.trim(),

        };
        
    }
      async validatePrivacyLink():Promise<{ url: string; headerText: string}> 
    {
        await this.PrivacyLink.click();
        await this.page.waitForLoadState('networkidle');
        const urlTxt=this.page.url();
        const HeaderText=await this.PrivacyPageText.innerText();
        return{
            url:urlTxt,
            headerText:HeaderText.trim(),

        };


    }   
    async validatContectUsLink():Promise<{ url: string; headerText: string}> 
    {
        await this.contact.click();
        await this.page.waitForLoadState('networkidle');
        const urlTxt=this.page.url();
        const HeaderText=await this.contactUsPageText.innerText();
        return{
            url:urlTxt,
            headerText:HeaderText.trim(),

        };


    }  


    } 



   




