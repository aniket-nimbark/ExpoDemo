export interface AppDataType {
  id: number;
  lable: string;
  icon: string;
}

export interface SheetHeaderType<T = string> {
  onDone: () => void;
  onSelect?: (value: T) => void;
  selected?: T;
  value?: T;
}


export type ItemType = "select" | "text" | "date" | "switch";
export type FormValue = string | boolean | Date;

export interface SubscriptionItemConfig {
  id: string;
  label: string;
  value: FormValue;
  type: ItemType;
  section: "APP" | "SCHEDULE";
}

export type SheetType =
  | "APP"
  | "AMOUNT"
  | "CATEGORY"
  | "START_DATE"
  | "FREQUENCY"
  | "REMIND_ME"
  | null;

export const sheetTypeByItemId: Record<string, SheetType> = {
  app: "APP",
  amount: "AMOUNT",
  category: "CATEGORY",
  startDate: "START_DATE",
  frequency: "FREQUENCY",
  remindMe: "REMIND_ME",
};

export interface FormType {
  app: string;
  amount: string;
  category: string;
  startDate: Date;
  frequency: string;
  remindMe: string;
  active: boolean;
}
