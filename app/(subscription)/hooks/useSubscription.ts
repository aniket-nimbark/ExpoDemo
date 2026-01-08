import { subscriptionFormData } from "@/constants";
import { SheetType, sheetTypeByItemId } from "@/interface";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { useMemo, useRef, useState } from "react";
import { Alert } from "react-native";

const DEFAULT_FORM = {
  app: "Choose an app",
  amount: "50.00",
  category: "Loan",
  startDate: new Date(),
  frequency: "Weekly",
  remindMe: "2 days before",
  active: true,
};

export const useSubscription = () => {
  const [activeSheet, setActiveSheet] = useState<SheetType>(null);

  const [form, setForm] = useState({
    app: "Choose an app",
    amount: "50.00",
    category: "Loan",
    startDate: new Date(),
    frequency: "Weekly",
    remindMe: "2 days before",
    active: true,
  });

  const updateField = <K extends keyof typeof form>(
    key: K,
    value: (typeof form)[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const bottomSheetModalRef = useRef<BottomSheetModal>(null);

  const openSheet = (id: string) => {
    const sheet = sheetTypeByItemId[id];
    if (!sheet) return;

    setActiveSheet(sheet);
    bottomSheetModalRef.current?.present();
  };

  const dataWithValues = subscriptionFormData.map((item) => ({
    ...item,
    value: form[item.id as keyof typeof form],
  }));

  const appSection = useMemo(
    () => dataWithValues.filter((i) => i.section === "APP"),
    [dataWithValues]
  );

  const scheduleSection = useMemo(
    () => dataWithValues.filter((i) => i.section === "SCHEDULE"),
    [dataWithValues]
  );

  const onDeletePress = () => {
    setForm(DEFAULT_FORM);
    setActiveSheet(null);
    bottomSheetModalRef.current?.dismiss();
  };

  const onSelect = (key: string, value: any) => {
    updateField(key as any, value);
    bottomSheetModalRef.current?.dismiss();
  };
  const onClose = () => {
    setActiveSheet(null);
    bottomSheetModalRef.current?.dismiss();
  };

  const onBackPress = () => {
    Alert.alert("Message", "Back button Pressed!");
  };
  const onSavePress = () => {
    Alert.alert("Success", "Data updated!");
  };

  return {
    activeSheet,
    form,
    updateField,
    openSheet,
    bottomSheetModalRef,
    appSection,
    scheduleSection,
    onDeletePress,
    onSelect,
    onClose,
    onBackPress,
    onSavePress,
  };
};
