import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';

export type RootTabParamList = {
  Home: undefined;
  Experiences: undefined;
  Trails:
    | { title?: string; description?: string; kind?: 'trails' | 'stay' }
    | undefined;
  Stay:
    | { title?: string; description?: string; kind?: 'trails' | 'stay' }
    | undefined;
  ExperienceDetail: { experienceId?: string } | undefined;
  SelectDateTime: { experienceId?: string } | undefined;
  BookingSummary:
    | {
        experienceId?: string;
        dateText?: string;
        displayDate?: string;
        timeText?: string;
        guests?: number;
      }
    | undefined;
  BookingConfirmed:
    | {
        experienceId?: string;
        displayDate?: string;
        timeText?: string;
        guests?: number;
        bookingRef?: string;
      }
    | undefined;
  Wellness: undefined;
  Dining: undefined;
  DiningDetail: { venueId?: string } | undefined;
  SelectReservationDetails: { venueId?: string } | undefined;
  DiningBookingSummary:
    | {
        venueId?: string;
        servicePeriod?: 'Lunch' | 'Dinner';
        displayDate?: string;
        timeText?: string;
        guests?: number;
      }
    | undefined;
  ReservationConfirmed:
    | {
        venueId?: string;
        servicePeriod?: 'Lunch' | 'Dinner';
        displayDate?: string;
        timeText?: string;
        guests?: number;
        referenceCode?: string;
      }
    | undefined;
  InRoomDishDetail: { dishId?: string } | undefined;
  OrderSummary: undefined;
  Settings: undefined;
  EditProfile: undefined;
  ChangeLanguage: undefined;
  TermsPolicies: undefined;
  Faq: undefined;
  SaijStories: undefined;
  Notifications: undefined;
  Chat: undefined;
};

export type RootTabNavigationProp<T extends keyof RootTabParamList> =
  BottomTabNavigationProp<RootTabParamList, T>;
