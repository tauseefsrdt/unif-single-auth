export type UIState = {
  isShowLogoutModal: boolean;
  isCreatePost: boolean;
  isEditPost: boolean;
  toggle1: boolean;
  toggle2: boolean;
  sidebar: boolean;
  drawer: boolean;
};

export type GlobalStuffState = {
  loggedInPersonNumber: string;
  loggedInUserDetails: any;
  selectedId: string | null | number;
  activeTab: string;
};

export const uiQueryKey = ["ui", "visibility"] as const;

export const globalQueryKey = ["ui", "global-stuff"] as const;

export const initialUIState: UIState = {
  isShowLogoutModal: false,
  isCreatePost: false,
  isEditPost: false,
  toggle1: false,
  toggle2: false,
  sidebar: false,
  drawer: false,
};

export const initialGlobalStuff: GlobalStuffState = {
  loggedInPersonNumber: "",
  loggedInUserDetails: {},
  selectedId: null,
  activeTab: "home",
};
