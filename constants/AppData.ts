import { Icons } from "@/assets";
import { SubscriptionItemConfig } from "@/interface";

export const AppPickerData = [
  { id: 1, lable: "Netflix", icon: Icons.netflix_ic },
  { id: 2, lable: "Spotify", icon: Icons.spotify_ic },
  { id: 3, lable: "New York Times", icon: Icons.newYorkTimes_ic },
  { id: 4, lable: "Wall Street Journal", icon: Icons.wallStreetJournal_ic },
  { id: 5, lable: "Hulu", icon: Icons.hulu_ic },
  { id: 6, lable: "Apple", icon: Icons.apple_ic },
  { id: 7, lable: "Amazon", icon: Icons.amazon_ic },
];

export const CategoryData = [
  { id: 1, lable: "Subscription", icon: Icons.subscription_ic },
  { id: 2, lable: "Utility", icon: Icons.utility_ic },
  { id: 3, lable: "Card Payment", icon: Icons.cardPayment_ic },
  { id: 4, lable: "Loan", icon: Icons.loan_ic },
  { id: 5, lable: "Rent", icon: Icons.rent_ic },
];

export const FrequencyOptions = [
  { id: 1, lable: "Weekly" },
  { id: 2, lable: "Monthly" },
  { id: 3, lable: "Anually" },
];

export const ReminderOptions = [
  { id: 1, lable: "Same day" },
  { id: 2, lable: "1 day before" },
  { id: 3, lable: "2 days before" },
  { id: 4, lable: "1 week before" },
];

export const subscriptionFormData: SubscriptionItemConfig[] = [
  {
    id: "app",
    label: "App",
    value: "Choose an app",
    type: "select",
    section: "APP",
  },
  {
    id: "amount",
    label: "Amount",
    value: "$50.00",
    type: "text",
    section: "APP",
  },
  {
    id: "category",
    label: "Category",
    value: "Loan",
    type: "select",
    section: "APP",
  },
  {
    id: "startDate",
    label: "Start Date",
    value: new Date(),
    type: "date",
    section: "SCHEDULE",
  },
  {
    id: "frequency",
    label: "Frequency",
    value: "Weekly",
    type: "select",
    section: "SCHEDULE",
  },
  {
    id: "remindMe",
    label: "Remind Me",
    value: "2 days before",
    type: "select",
    section: "SCHEDULE",
  },
  {
    id: "active",
    label: "Active",
    value: true,
    type: "switch",
    section: "SCHEDULE",
  },
];
