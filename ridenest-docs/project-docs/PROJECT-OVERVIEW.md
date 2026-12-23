# RideNest — Project Overview

## Product
RideNest is a portfolio/demo marketplace for renting cars and motorcycles. It does not list accessories or unrelated rental products. The application demonstrates customer, vehicle-owner, and administrator workflows using test data and test payments.

## Supported vehicle categories
- Car
- Motorcycle

## Rental models
- Cars: self-drive and with-driver options.
- Motorcycles: self-ride only. A with-driver option is not offered for motorcycles in this project.

## Pricing models
- Hourly rental
- Daily rental

Each vehicle owner chooses the pricing unit supported by a listing. The booking flow calculates the amount from the listing's unit price and the requested duration. The server is authoritative for price calculation; never trust a total sent by the browser.

## Roles
- Customer: browse vehicles, create/cancel eligible bookings, pay in test mode, and view their own booking history.
- Owner: create and manage only their own vehicle listings, and approve or reject eligible booking requests for their vehicles.
- Admin: manage users and roles, block/unblock users, inspect all vehicles, bookings, and payments, and view platform statistics.

## Core journey
1. Browse and filter cars or motorcycles.
2. Open a vehicle detail page and choose an eligible rental option and time period.
3. Submit a booking request.
4. Complete Stripe test checkout when payment is required.
5. The backend verifies the payment before marking the payment as paid.
6. The owner approves or rejects the booking. Booking/payment state transitions are validated on the server.

## Demo boundary
This is an educational portfolio project, not a real-world vehicle rental or payment service. Use fictional listing data and Stripe test mode only. Do not collect real identity documents, driving licences, or sensitive personal information.
