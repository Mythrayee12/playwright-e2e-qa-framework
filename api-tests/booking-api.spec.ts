
import { test, expect } from '@playwright/test';

const API_URL = 'https://restful-booker.herokuapp.com';

test.describe('Booking API Tests', () => {

  test('API01 - Retrieve all bookings', async ({ request }) => {

    const response = await request.get(`${API_URL}/booking`);

    // Validate HTTP status
    expect(response.status()).toBe(200);

    // Validate response body
    const bookings = await response.json();

    expect(Array.isArray(bookings)).toBeTruthy();

    // Validate booking ID structure when records exist
    if (bookings.length > 0) {
      expect(typeof bookings[0].bookingid).toBe('number');
    }
  });

  test('API02 - Retrieve booking by ID', async ({ request }) => {

    // First retrieve available booking IDs
    const listResponse = await request.get(`${API_URL}/booking`);

    expect(listResponse.status()).toBe(200);

    const bookings = await listResponse.json();

    expect(bookings.length).toBeGreaterThan(0);

    // Dynamically select an existing booking ID
    const bookingId = bookings[0].bookingid;

    // Retrieve booking details
    const response = await request.get(
      `${API_URL}/booking/${bookingId}`
    );

    expect(response.status()).toBe(200);

    const booking = await response.json();

    // Validate response fields
    expect(booking).toHaveProperty('firstname');
    expect(booking).toHaveProperty('lastname');
    expect(booking).toHaveProperty('totalprice');
    expect(booking).toHaveProperty('bookingdates');

    expect(typeof booking.firstname).toBe('string');
    expect(typeof booking.totalprice).toBe('number');
  });

test('API03 - Create a new booking', async ({ request }) => {
  const response = await request.post(`${API_URL}/booking`, {
    data: {
      firstname: 'Mythrayee',
      lastname: 'QA',
      totalprice: 150,
      depositpaid: true,
      bookingdates: {
        checkin: '2027-01-10',
        checkout: '2027-01-15'
      },
      additionalneeds: 'Breakfast'
    }
  });

  expect(response.status()).toBe(200);

  const booking = await response.json();

  expect(booking.bookingid).toBeTruthy();
  expect(booking.booking.firstname).toBe('Mythrayee');
  expect(booking.booking.lastname).toBe('QA');
  expect(booking.booking.totalprice).toBe(150);
  expect(booking.booking.depositpaid).toBe(true);
});

test('API04 - Update an existing booking', async ({ request }) => {
  // Step 1: Create a booking
  const createResponse = await request.post(`${API_URL}/booking`, {
    data: {
      firstname: 'OldName',
      lastname: 'OldLast',
      totalprice: 100,
      depositpaid: false,
      bookingdates: {
        checkin: '2027-02-10',
        checkout: '2027-02-15'
      },
      additionalneeds: 'None'
    }
  });

  expect(createResponse.status()).toBe(200);
  const createdBooking = await createResponse.json();
  const bookingId = createdBooking.bookingid;

  expect(bookingId).toBeTruthy();

  // Step 2: Authenticate and obtain a token
  const authResponse = await request.post(`${API_URL}/auth`, {
    data: {
      username: 'admin',
      password: 'password123'
    }
  });

  expect(authResponse.status()).toBe(200);
  const authData = await authResponse.json();
  expect(authData.token).toBeTruthy();

  // Step 3: Update the booking
  const updateResponse = await request.put(
    `${API_URL}/booking/${bookingId}`,
    {
      headers: {
        Cookie: `token=${authData.token}`
      },
      data: {
        firstname: 'UpdatedName',
        lastname: 'UpdatedLast',
        totalprice: 250,
        depositpaid: true,
        bookingdates: {
          checkin: '2027-03-10',
          checkout: '2027-03-15'
        },
        additionalneeds: 'Breakfast'
      }
    }
  );

  // Step 4: Verify the update
  expect(updateResponse.status()).toBe(200);

  const updatedBooking = await updateResponse.json();

  expect(updatedBooking.firstname).toBe('UpdatedName');
  expect(updatedBooking.lastname).toBe('UpdatedLast');
  expect(updatedBooking.totalprice).toBe(250);
  expect(updatedBooking.depositpaid).toBe(true);
  expect(updatedBooking.additionalneeds).toBe('Breakfast');
});


});
