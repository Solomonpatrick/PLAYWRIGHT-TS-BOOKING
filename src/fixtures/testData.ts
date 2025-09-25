export interface GuestDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}


export function buildValidGuestDetails(overrides: Partial<GuestDetails> = {}): GuestDetails {
  const base: GuestDetails = {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '01234567890',
  };
  return { ...base, ...overrides };
}


export function buildInvalidGuestDetails(overrides: Partial<GuestDetails> = {}): GuestDetails {
  const base: GuestDetails = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
  };
  return { ...base, ...overrides };
}