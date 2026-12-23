// Booking date rules. Server er rule (bookings/01_RULES_AND_STATUS.md) er moto.
// Server o abar check kore, ekhane shudhu user ke taratari bhul dekhanor jonno
export const MIN_RENTAL_DAYS = 1;
export const MAX_RENTAL_DAYS = 30;

const MS_PER_DAY = 24 * 60 * 60 * 1000;

// Browser er local date na, Dhaka r ajker date. en-CA format e "2026-12-24" ashe
export function getTodayInDhaka() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" }).format(new Date());
}

// Duto "YYYY-MM-DD" er moddhe koyta din. Duto din-i dhora hoy: 24 theke 26 = 3 din.
// UTC te hishab kori jeno daylight saving ba timezone e din 23/25 ghonta na hoy
export function countRentalDays(startDate, endDate) {
  const start = Date.parse(`${startDate}T00:00:00Z`);
  const end = Date.parse(`${endDate}T00:00:00Z`);
  return Math.round((end - start) / MS_PER_DAY) + 1;
}

// Booked din gulo ["2026-12-28","2026-12-29","2026-12-31"] ke range e bhange:
// [["2026-12-28","2026-12-29"], ["2026-12-31","2026-12-31"]]. Dekhate shubidha
export function groupDaysIntoRanges(days) {
  const sortedDays = [...days].sort();
  const ranges = [];

  for (const day of sortedDays) {
    const lastRange = ranges.at(-1);
    if (lastRange && countRentalDays(lastRange[1], day) === 2) {
      lastRange[1] = day;
    } else {
      ranges.push([day, day]);
    }
  }
  return ranges;
}

// Chosen range e kono booked din porle shegulo return kore
export function findBookedDaysInRange(bookedDays, startDate, endDate) {
  return bookedDays.filter((day) => day >= startDate && day <= endDate);
}

// Pending booking er hold er koto second baki. 0 hole shesh
export function getSecondsLeft(holdExpiresAt, nowMs) {
  return Math.max(0, Math.floor((Date.parse(holdExpiresAt) - nowMs) / 1000));
}
