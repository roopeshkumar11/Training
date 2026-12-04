import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';

export type RootTabParamList = {
  Home: undefined;
  Wellness: undefined;
  Settings: undefined;
  EditProfile: undefined;
  ChangeLanguage: undefined;
  TermsPolicies: undefined;
};

export type RootTabNavigationProp<T extends keyof RootTabParamList> =
  BottomTabNavigationProp<RootTabParamList, T>;
