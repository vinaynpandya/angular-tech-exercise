import { TestBed } from '@angular/core/testing';

import { ContactService } from './contact.service';

describe('ContactService', () => {
  let service: ContactService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ContactService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return a list of states', (done) => {
    service.getStates().subscribe((states) => {
      expect(states).toContain('California');
      expect(states.length).toBeGreaterThan(0);
      done();
    });
  });

  it('should save contact values and return a success message', (done) => {
    const contact = {
      name: 'Jane Doe',
      address: '123 Elm St',
      city: 'Anytown',
      state: 'California',
      zipcode: '90210',
    };

    service.saveContacts(contact).subscribe((result) => {
      expect(result.success).toBeTrue();
      expect(result.message).toContain('Jane Doe');
      done();
    });
  });
});
