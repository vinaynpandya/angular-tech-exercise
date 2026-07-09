import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { Observable } from 'rxjs';
import { ContactService } from '../contact.service';
import { Contact } from '../model/Contact';

@Component({
  selector: 'app-contacts',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule,
    MatFormFieldModule,
    MatExpansionModule,
    MatSelectModule,
    MatButtonModule,
  ],
  templateUrl: './contacts.component.html',
  styleUrl: './contacts.component.scss',
})
export class ContactsComponent {
  contactForm!: FormGroup;
  contactsModel: Contact[] = [];
  states$!: Observable<string[]>;
  messageBundle$!: Observable<Record<string, string>>;
  submitResult = '';

  constructor(private fb: FormBuilder, private contactService: ContactService) {
    this.contactsModel = [this.emptyContact(), this.emptyContact()];
    this.contactForm = this.fb.group({
      contacts: this.createContactsArray(this.contactsModel),
    });

    this.states$ = this.contactService.getStates();
    this.messageBundle$ = this.contactService.getMessageBundle();
  }

  get contacts(): FormArray {
    return this.contactForm.get('contacts') as FormArray;
  }

  emptyContact(): Contact {
    return {
      name: '',
      address: '',
      city: '',
      state: '',
      zipcode: '',
    };
  }

  createContactsArray(contacts: Contact[]): FormArray {
    return this.fb.array(contacts.map((contact) => this.buildContactGroup(contact)));
  }

  buildContactGroup(contact: Contact = this.emptyContact()): FormGroup {
    return this.fb.group({
      name: [contact.name],
      address: [contact.address],
      city: [contact.city],
      state: [contact.state],
      zipcode: [contact.zipcode],
    });
  }

  addContact(): void {
    this.contactsModel.push(this.emptyContact());
    this.contacts.push(this.buildContactGroup(this.emptyContact()));
  }

  removeContact(index: number): void {
    if (this.contacts.length > 1) {
      this.contactsModel.splice(index, 1);
      this.contacts.removeAt(index);
    }
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      return;
    }

    this.contactsModel = this.contacts.value as Contact[];
    this.contactService.saveContacts(this.contactsModel).subscribe((result) => {
      this.submitResult = result.message;
      console.log('Submit result:', result);
    });
  }

  onCancel(): void {
    this.contactsModel = [this.emptyContact()];
    this.contactForm.setControl('contacts', this.createContactsArray(this.contactsModel));
    this.submitResult = '';
  }
}
