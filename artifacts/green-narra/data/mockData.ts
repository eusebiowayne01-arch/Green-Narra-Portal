import { ImageSourcePropType } from "react-native";

export const HERO_IMAGE = require("../assets/images/hero-campsite.png");
export const TENT_IMAGE = require("../assets/images/tent-night.png");
export const CANOPY_IMAGE = require("../assets/images/canopy-deck.png");
export const BONFIRE_IMAGE = require("../assets/images/bonfire.png");
export const WATERFALL_IMAGE = require("../assets/images/waterfall.png");

export const GALLERY_IMAGES: ImageSourcePropType[] = [
  HERO_IMAGE,
  TENT_IMAGE,
  CANOPY_IMAGE,
  BONFIRE_IMAGE,
  WATERFALL_IMAGE,
  CANOPY_IMAGE,
  TENT_IMAGE,
  BONFIRE_IMAGE,
];

export type SpotStatus = "available" | "booked" | "selected" | "blocked";

export const SPOT_PRICES = {
  regular: 800,
  canopy: 1200,
  dayUse: 400,
};

export const PROMOTIONS = [
  {
    id: "p1",
    title: "Advance Booking Deal",
    discount: "15% OFF",
    description: "Book 30 days in advance",
    image: HERO_IMAGE,
  },
  {
    id: "p2",
    title: "New Canopy Area",
    discount: "JUST OPENED",
    description: "Experience comfort in nature",
    image: CANOPY_IMAGE,
  },
  {
    id: "p3",
    title: "Weekday Getaway",
    discount: "20% OFF",
    description: "Mon to Thu stays",
    image: WATERFALL_IMAGE,
  },
];

export const NATURE_QUOTES = [
  {
    id: "q1",
    text: "The mountains are calling and I must go.",
    author: "John Muir",
  },
  {
    id: "q2",
    text: "In every walk with nature, one receives far more than he seeks.",
    author: "John Muir",
  },
  {
    id: "q3",
    text: "Not all those who wander are lost.",
    author: "J.R.R. Tolkien",
  },
  {
    id: "q4",
    text: "Adopt the pace of nature: her secret is patience.",
    author: "Ralph Waldo Emerson",
  },
];

export type InquiryStatus = "NEW" | "PENDING";

export interface Inquiry {
  id: string;
  name: string;
  initials: string;
  dateRange: string;
  spot: "Regular Spot" | "Canopy Spot";
  pax: number;
  status: InquiryStatus;
  source: "Facebook" | "Direct" | "Referral";
}

export const INQUIRIES: Inquiry[] = [
  {
    id: "i1",
    name: "Mark Santos",
    initials: "MS",
    dateRange: "May 2 – May 4, 2026",
    spot: "Canopy Spot",
    pax: 4,
    status: "NEW",
    source: "Facebook",
  },
  {
    id: "i2",
    name: "Jessa Dela Cruz",
    initials: "JD",
    dateRange: "May 10 – May 12, 2026",
    spot: "Regular Spot",
    pax: 6,
    status: "NEW",
    source: "Facebook",
  },
  {
    id: "i3",
    name: "Angelo Reyes",
    initials: "AR",
    dateRange: "May 15 – May 17, 2026",
    spot: "Canopy Spot",
    pax: 5,
    status: "PENDING",
    source: "Facebook",
  },
  {
    id: "i4",
    name: "Carmela Lopez",
    initials: "CL",
    dateRange: "May 21 – May 23, 2026",
    spot: "Regular Spot",
    pax: 3,
    status: "NEW",
    source: "Direct",
  },
];

export type FolioStatus = "PAID" | "SETTLED" | "PARTIAL";

export interface FolioEntry {
  id: string;
  name: string;
  initials: string;
  spot: string;
  spotNumber: string;
  checkout: string;
  balance: number;
  status: FolioStatus;
}

export const FOLIO: FolioEntry[] = [
  {
    id: "f1",
    name: "Maria Cruz",
    initials: "MC",
    spot: "Canopy Spot #1",
    spotNumber: "C-01",
    checkout: "Apr 26, 2026",
    balance: 1350,
    status: "PARTIAL",
  },
  {
    id: "f2",
    name: "Juan Dela Cruz",
    initials: "JD",
    spot: "Regular Spot #3",
    spotNumber: "R-03",
    checkout: "Apr 24, 2026",
    balance: 0,
    status: "SETTLED",
  },
  {
    id: "f3",
    name: "Mark Reyes",
    initials: "MR",
    spot: "Canopy Spot #8",
    spotNumber: "C-08",
    checkout: "Apr 26, 2026",
    balance: 850,
    status: "PARTIAL",
  },
  {
    id: "f4",
    name: "Ana Santos",
    initials: "AS",
    spot: "Regular Spot #2",
    spotNumber: "R-02",
    checkout: "Apr 25, 2026",
    balance: 600,
    status: "PARTIAL",
  },
];

export interface ArrivalEntry {
  id: string;
  name: string;
  initials: string;
  spotNumber: string;
  type: "Canopy" | "Regular";
  arrival: string;
  departure: string;
}

export const ARRIVALS_TODAY: ArrivalEntry[] = [
  {
    id: "a1",
    name: "Juan Dela Cruz",
    initials: "JD",
    spotNumber: "C-05",
    type: "Canopy",
    arrival: "Today",
    departure: "Apr 26",
  },
  {
    id: "a2",
    name: "Maria Santos",
    initials: "MS",
    spotNumber: "R-02",
    type: "Regular",
    arrival: "Today",
    departure: "Apr 25",
  },
  {
    id: "a3",
    name: "Mark Reyes",
    initials: "MR",
    spotNumber: "C-08",
    type: "Canopy",
    arrival: "Today",
    departure: "Apr 26",
  },
  {
    id: "a4",
    name: "Ana Cruz",
    initials: "AC",
    spotNumber: "R-04",
    type: "Regular",
    arrival: "Today",
    departure: "Apr 25",
  },
  {
    id: "a5",
    name: "Roberto Garcia",
    initials: "RG",
    spotNumber: "R-06",
    type: "Regular",
    arrival: "Today",
    departure: "Apr 26",
  },
];

export type StaffRole = "Owner" | "Manager" | "Front Desk" | "Staff";
export type AccessLevel = "Full Access" | "Limited Access";

export interface StaffMember {
  id: string;
  name: string;
  initials: string;
  role: StaffRole;
  access: AccessLevel;
}

export const STAFF: StaffMember[] = [
  { id: "s1", name: "Admin User", initials: "AU", role: "Owner", access: "Full Access" },
  { id: "s2", name: "John Carlos", initials: "JC", role: "Manager", access: "Full Access" },
  { id: "s3", name: "Lea White", initials: "LW", role: "Front Desk", access: "Limited Access" },
  { id: "s4", name: "Mark Anthony", initials: "MA", role: "Staff", access: "Limited Access" },
];

export interface Review {
  id: string;
  name: string;
  initials: string;
  rating: number;
  date: string;
  text: string;
}

export const REVIEWS: Review[] = [
  {
    id: "r1",
    name: "Aira Mendoza",
    initials: "AM",
    rating: 5,
    date: "Apr 18, 2026",
    text: "The most peaceful weekend we have had in years. The bonfire setup was perfect and the brewed coffee in the morning made every sunrise unforgettable.",
  },
  {
    id: "r2",
    name: "Paolo Reyes",
    initials: "PR",
    rating: 5,
    date: "Apr 12, 2026",
    text: "Canopy spot is a 10/10. Felt like a private treehouse. The owners are warm and welcoming — they remembered our names by the second day.",
  },
  {
    id: "r3",
    name: "Camille Santos",
    initials: "CS",
    rating: 4,
    date: "Apr 05, 2026",
    text: "Quiet, clean, and so green. The valley view at golden hour is something every Manila local should experience at least once.",
  },
  {
    id: "r4",
    name: "Daniel Cruz",
    initials: "DC",
    rating: 5,
    date: "Mar 28, 2026",
    text: "Best campsite in Benguet. Period. Booking through the app made everything seamless — no back and forth on Messenger.",
  },
];

export interface StaffPick {
  id: string;
  title: string;
  description: string;
  image: ImageSourcePropType;
}

export const STAFF_PICKS: StaffPick[] = [
  {
    id: "sp1",
    title: "Best Sunset Spot",
    description: "Canopy #3 — overlooks the western valley ridge.",
    image: CANOPY_IMAGE,
  },
  {
    id: "sp2",
    title: "Most Peaceful Corner",
    description: "Regular #6 — tucked beside the old narra grove.",
    image: WATERFALL_IMAGE,
  },
  {
    id: "sp3",
    title: "Couples Favorite",
    description: "Canopy #1 — private deck with the best stargazing.",
    image: TENT_IMAGE,
  },
];

export type SpotMapStatus = "available" | "occupied" | "pending" | "maintenance";

export interface SpotMapCell {
  id: number;
  status: SpotMapStatus;
  type: "regular" | "canopy";
}

export const SPOT_MAP: SpotMapCell[] = [
  { id: 1, status: "available", type: "regular" },
  { id: 2, status: "occupied", type: "regular" },
  { id: 3, status: "available", type: "regular" },
  { id: 4, status: "occupied", type: "regular" },
  { id: 5, status: "occupied", type: "canopy" },
  { id: 6, status: "available", type: "canopy" },
  { id: 7, status: "pending", type: "canopy" },
  { id: 8, status: "occupied", type: "canopy" },
  { id: 9, status: "available", type: "regular" },
  { id: 10, status: "maintenance", type: "regular" },
  { id: 11, status: "available", type: "regular" },
  { id: 12, status: "occupied", type: "canopy" },
  { id: 13, status: "available", type: "canopy" },
  { id: 14, status: "pending", type: "regular" },
  { id: 15, status: "occupied", type: "regular" },
  { id: 16, status: "available", type: "canopy" },
];

export const REVENUE_DATA = [
  { label: "Nov", value: 142000 },
  { label: "Dec", value: 198000 },
  { label: "Jan", value: 165000 },
  { label: "Feb", value: 184000 },
  { label: "Mar", value: 221000 },
  { label: "Apr", value: 247000 },
];

export const GUEST_INSIGHTS = {
  topGuests: [
    { id: "g1", name: "Juan Dela Cruz", initials: "JD", visits: 8 },
    { id: "g2", name: "Maria Cruz", initials: "MC", visits: 6 },
    { id: "g3", name: "Paolo Reyes", initials: "PR", visits: 5 },
    { id: "g4", name: "Aira Mendoza", initials: "AM", visits: 4 },
  ],
  averageStay: "2.4 nights",
  topSpotType: "Canopy Spot",
  repeatRate: "38%",
};

export const formatCurrency = (n: number) => `₱${n.toLocaleString()}`;

export const SAMPLE_GUEST_BOOKINGS = [
  {
    dateRange: "Apr 24 – Apr 26, 2026",
    spotType: "Canopy Spot #5",
    guestCount: 4,
    totalAmount: 4800,
    status: "Confirmed" as const,
  },
  {
    dateRange: "May 15 – May 17, 2026",
    spotType: "Regular Spot #2",
    guestCount: 6,
    totalAmount: 3600,
    status: "Pending" as const,
  },
  {
    dateRange: "Jun 5 – Jun 7, 2026",
    spotType: "Canopy Spot #3",
    guestCount: 4,
    totalAmount: 4800,
    status: "Confirmed" as const,
  },
];
