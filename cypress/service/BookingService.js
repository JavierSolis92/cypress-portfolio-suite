class BookingService {
    createToken(credentials) {
        return cy.request({
            method: 'POST',
            url: 'https://restful-booker.herokuapp.com/auth',
            headers: { 'Content-Type': 'application/json' },
            body: credentials
        });
    }
    
    createBooking(bookingPayload) {
        return cy.request({
            method: 'POST',
            url: 'https://restful-booker.herokuapp.com/booking',
            headers: {
                'Content-Type': 'application/json'
            },
            body: bookingPayload,
            failOnStatusCode: false 
        });
    }

    getBooking(bookingId) {
        return cy.request({
            method: 'GET',
            url: `https://restful-booker.herokuapp.com/booking/${bookingId}`
        });
    }

    deleteBooking(bookingId, token) {
        return cy.request({
            method: 'DELETE',
            url: `https://restful-booker.herokuapp.com/booking/${bookingId}`,
            headers: {
                'Content-Type': 'application/json',
                'Cookie': `token=${token}`
            }
        });
    }
}

export const bookingService = new BookingService();