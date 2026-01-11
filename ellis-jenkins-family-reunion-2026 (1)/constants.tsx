
import { EventItem } from './types';

export const FAMILY_NAME = "Ellis-Jenkins Family Reunion 2026";
export const SLOGAN = "ROOTS IN THE GROUND WHERE MY FAM AT?";
export const REUNION_DATES = "June 26th - 28th, 2026";
export const LOCATION = "Summerville & North Charleston, SC";

export const SCHEDULE_DATA: EventItem[] = [
  {
    id: '1',
    time: 'Friday, June 26, 6PM-10PM',
    title: 'Reunion Mixer',
    description: 'Kick off the weekend! Pick up your custom-designed T-shirts and catch up with everyone.',
    location: 'Doty Park, 320 N. Laurel St., Summerville, SC',
    category: 'activity'
  },
  {
    id: '2',
    time: 'Saturday, June 27, 9AM-5PM',
    title: 'Reunion Cookout',
    description: 'Food, fun, and games. Note: Park Entrance Fee $2 per person (not covered by registration).',
    location: 'Wannamaker Park, 8888 University Blvd, N. Charleston, SC (Cottonwood Shelter)',
    category: 'meal'
  },
  {
    id: '3',
    time: 'Sunday, June 28, 8AM',
    title: 'Church Services (Optional)',
    description: 'Worship together as a family to conclude our reunion weekend.',
    location: 'Royal Baptist Missionary Church, 4761 Luella Ave, N. Charleston, SC',
    category: 'ceremony'
  }
];

export const FAMILY_BRANCHES = [
  "Ellis Branch",
  "Jenkins Branch",
  "Summerville Connections",
  "Charleston Branch",
  "Extended Family & Friends"
];

export const PRICING = {
  adult: 60, // Ages 6 and older
  child: 0,  // Ages 5 and younger
  swagBag: 20
};

export const HOTEL_INFO = {
  name: "Hampton Inn & Suites - Charleston Airport",
  price: "$149/night (1K or 2Q)",
  address: "3020 Montague Ave, Charleston, SC 29418",
  phone: "843-990-5100",
  code: "903",
  link: "https://www.hilton.com/en/attend-my-event/chsaphx-903-f47b7e28-f6d1-45f2-9909-ac06393611f6/"
};

export const CONTACTS = [
  { name: "Lamar Ellis", email: "lellis43@comcast.net", phone: "904-651-5481" },
  { name: "Renee Harrison", email: "reneeharrison21@yahoo.com", phone: "843-452-4975" },
  { name: "Courtney White", email: "courtneyelease@gmail.com", phone: "854-444-0096" }
];
