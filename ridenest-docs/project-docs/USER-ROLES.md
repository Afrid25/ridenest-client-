# User Roles and Permissions

| Capability | Customer | Owner | Admin |
|---|---:|---:|---:|
| Browse published vehicles | Yes | Yes | Yes |
| Create booking | Yes | No | No |
| View own bookings | Yes | — | Yes (all) |
| Manage own vehicle listings | No | Yes | Yes (moderation) |
| Review bookings for owned vehicles | No | Yes | Yes (oversight) |
| Approve/decline owned-vehicle booking | No | Yes | No (unless a separately documented admin override is added) |
| View own dashboard | Yes | Yes | Yes |
| View all users/payments | No | No | Yes |
| Change user role/block user | No | No | Yes |

## Authorization principles
- Default deny: a route is private unless explicitly public.
- Authentication identifies the user; authorization checks role and resource ownership.
- Never accept `ownerId`, `customerId`, `role`, or payment status from the client as trusted authority for protected operations.
- Blocked users are denied protected write operations and new bookings.
