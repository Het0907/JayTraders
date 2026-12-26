// Carbon steel pipe dimensions in mm, from ASME B36.10M.
// od = outside diameter; wall = wall thickness by schedule.
export const schedules = ['40', '80', '160'];

export const pipeSizes = [
  { nps: '1/2', dn: 15, od: 21.3, wall: { 40: 2.77, 80: 3.73, 160: 4.78 } },
  { nps: '3/4', dn: 20, od: 26.7, wall: { 40: 2.87, 80: 3.91, 160: 5.56 } },
  { nps: '1', dn: 25, od: 33.4, wall: { 40: 3.38, 80: 4.55, 160: 6.35 } },
  { nps: '1 1/4', dn: 32, od: 42.2, wall: { 40: 3.56, 80: 4.85, 160: 6.35 } },
  { nps: '1 1/2', dn: 40, od: 48.3, wall: { 40: 3.68, 80: 5.08, 160: 7.14 } },
  { nps: '2', dn: 50, od: 60.3, wall: { 40: 3.91, 80: 5.54, 160: 8.74 } },
  { nps: '2 1/2', dn: 65, od: 73.0, wall: { 40: 5.16, 80: 7.01, 160: 9.53 } },
  { nps: '3', dn: 80, od: 88.9, wall: { 40: 5.49, 80: 7.62, 160: 11.13 } },
  { nps: '4', dn: 100, od: 114.3, wall: { 40: 6.02, 80: 8.56, 160: 13.49 } },
  { nps: '5', dn: 125, od: 141.3, wall: { 40: 6.55, 80: 9.53, 160: 15.88 } },
  { nps: '6', dn: 150, od: 168.3, wall: { 40: 7.11, 80: 10.97, 160: 18.26 } },
  { nps: '8', dn: 200, od: 219.1, wall: { 40: 8.18, 80: 12.7, 160: 23.01 } },
  { nps: '10', dn: 250, od: 273.0, wall: { 40: 9.27, 80: 15.09, 160: 28.58 } },
  { nps: '12', dn: 300, od: 323.8, wall: { 40: 10.31, 80: 17.48, 160: 33.32 } },
];

// Plain-end mass in kg per metre (ASME B36.10M formula).
export const weightPerMetre = (od, wall) => 0.0246615 * (od - wall) * wall;
