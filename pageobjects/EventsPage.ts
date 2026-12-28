import { expect, Page, Locator } from "@playwright/test";

export class EventsPage{
    page:Page;
    events:Locator ;
addNewEvent:Locator ;
titlePlaceholder:Locator ;
descPlaceholder:Locator ;
occation:Locator ;
city:Locator ;
venue:Locator ;
dateTime:Locator ;
price:Locator ;
seats:Locator ;
imageLink:Locator ;
addEventBtn:Locator ;
createdEventName:Locator ;
 allEventsInCreatePage: Locator;
 toast: Locator;
 eventRows: Locator;
 deleteBtn: Locator;
 deleteMsg: Locator;
 confirmDelete: Locator;
 homebtn: Locator;

    constructor(page: Page){
        this.page=page;
        this.events= page.locator('#nav-events');
        this.addNewEvent= page.getByRole('button', { name: 'Add New Event' });
        this.titlePlaceholder= page.locator('#event-title-input');
        this.descPlaceholder= page.locator("textarea[placeholder*='Describe ']");
        this.occation = page.locator('#category');
        this.city= page.locator('#city');
        this.venue=page.locator('#venue');
        this.dateTime= page.getByLabel('Event Date & Time*');
        this.price= page.getByLabel('Price ($)*');
        this.seats= page.getByLabel('Total Seats*');
        this.imageLink=page.locator('input[id="image-url-(optional)"]')
        this.addEventBtn= page.locator('#add-event-btn');
        this.allEventsInCreatePage= page.locator("tbody tr td:first-child")
        this.createdEventName= page.locator("//tbody/tr[4]/td[1]")
        this.eventRows= page.locator('#event-table-row');
        this.toast =page.locator('[aria-live="polite"]');
        this.deleteBtn= page.locator('#delete-event-btn');
        this.deleteMsg=page.locator("p[class*=\'text-sm\']");
        this.confirmDelete=page.locator("#confirm-dialog-yes");
        this.homebtn=page.locator('#nav-home');

    }

   
async createEvent(eventName: string, eventDesc: string, city:string, venue: string, imageLink: string){
  await this.events.click()
 await this.addNewEvent.click();
 await expect(this.titlePlaceholder).toBeVisible();   // form is rendered

 await this.titlePlaceholder.fill(eventName);
  await this.descPlaceholder.fill(eventDesc);
 await this.occation.selectOption('Festival');
  await this.city.fill(city);
    await this.venue.fill(venue);
 await this.dateTime.fill('2027-10-27T07:42');
  await this.price.fill('10');
await this.seats.fill('1000');
await this.imageLink.fill(imageLink);
  await this.addEventBtn.click();
await expect (this.toast).toBeVisible();
const allTitles = await this.allEventsInCreatePage.allTextContents();

  let found = false;
  for (const title of allTitles) {
    if (title.trim() === eventName) {
      found = true;
      break;
    }
  }
  expect(found).toBeTruthy();
  return eventName;
}

async deleteEvent(eventName: string){
  const eventRow = this.eventRows.filter({
    has: this.page.getByText(eventName, { exact: true })
  });

  await eventRow.getByRole('button', { name: 'Delete' }).click();
  const modalMsg = await this.deleteMsg.last().textContent();
  expect(modalMsg).toBe("This will permanently delete the event and all associated bookings. This cannot be undone.");
  await this.confirmDelete.click();
}

}
