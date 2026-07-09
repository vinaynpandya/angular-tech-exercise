import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Contact } from './model/Contact';

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  // Keep in mind these should behave asynchronusly

  constructor() {}

  // The following method should return a key:value object for any static text needed for the view
  // Ex. 'form.label.title': 'Contact'
  getMessageBundle(): Observable<Record<string, string>> {
    return of({
      'form.label.title': 'Contact',
      'form.label.name': 'Name',
      'form.label.address': 'Address',
      'form.label.city': 'City',
      'form.label.state': 'State',
      'form.label.zip': 'Zip Code',
    }).pipe(delay(0));
  }

  // The following method should return a list of states used in the select input
  getStates(): Observable<string[]> {
    return of([
      'Alabama',
      'Alaska',
      'Arizona',
      'Arkansas',
      'California',
      'Colorado',
      'Connecticut',
      'Delaware',
      'Florida',
      'Georgia',
    ]).pipe(delay(0));
  }

  // The following method should accept the form values and return a success msg
  saveContacts(contacts: Contact | Contact[]): Observable<{ success: boolean; message: string }> {
    const contactList = Array.isArray(contacts) ? contacts : [contacts];
    const count = contactList.length;

    const message = count === 1
      ? contactList[0].name
        ? `Contact ${contactList[0].name} saved successfully.`
        : 'Contact saved successfully.'
      : `Saved ${count} contacts successfully.`;

    return of({ success: true, message }).pipe(delay(0));
  }
}
