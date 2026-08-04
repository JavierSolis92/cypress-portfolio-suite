import { bookingService } from '../service/BookingService';
import  bookingData  from '../fixtures/bookingData.json';

describe('Pruebas de API con Restful-Booker', () => {
  let bookingId;
  let authToken;

  before(() => {
    bookingService.createToken({ username: "admin", password: "password123" })
      .then((response) => {
          expect(response.status).to.eq(200);
          authToken = response.body.token; 
          });
  });

  it('1. POST - Crear una reserva', () => {
    bookingService.createBooking(bookingData).then((response) => {
        expect(response.status).to.eq(200);
        bookingId = response.body.bookingid; 
        cy.log('Reserva creada con ID: ' + bookingId);
    });
  });

  it('2. GET - Consultar la reserva creada', () => {
    bookingService.getBooking(bookingId).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.firstname).to.eq(bookingData.firstname);
    });
  });

  it('3. DELETE - Eliminar la reserva', () => {
    bookingService.deleteBooking(bookingId, authToken).then((response) => {
        expect(response.status).to.eq(201); 
    });
  });
});
