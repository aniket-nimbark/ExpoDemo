import { horizontalScale } from "@/constants";
import { FormType, SheetType } from "@/interface";
import {
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
  BottomSheetModal,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import React, { forwardRef, useCallback } from "react";
import { StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  AmountSheet,
  AppPickerSheet,
  CategorySheet,
  DateSheet,
  FrequencySheet,
  ReminderSheet,
} from "../sheets";

interface Props {
  snapPoints: (string | number)[];
  activeSheet: SheetType;
  value: FormType;
  onSelect: (key: string, value: any) => void;
  onClose: () => void;
}

const AppBottomSheet = forwardRef<BottomSheetModal, Props>(
  ({ snapPoints, activeSheet, value, onSelect, onClose }, ref) => {
    const insets = useSafeAreaInsets();
    const renderBackdrop = useCallback(
      (props: BottomSheetBackdropProps) => (
        <BottomSheetBackdrop
          {...props}
          opacity={0.5}
          appearsOnIndex={0}
          disappearsOnIndex={-1}
        />
      ),
      []
    );

    const renderContent = () => {
      switch (activeSheet) {
        case "APP":
          return (
            <AppPickerSheet
              selected={value.app}
              onSelect={(val: string) => onSelect("app", val)}
              onDone={onClose}
            />
          );

        case "AMOUNT":
          return (
            <AmountSheet
              value={value.amount}
              onSelect={(val: string) => onSelect("amount", val)}
              onDone={onClose}
            />
          );

        case "CATEGORY":
          return (
            <CategorySheet
              selected={value.category}
              onSelect={(val: string) => onSelect("category", val)}
              onDone={onClose}
            />
          );

        case "START_DATE":
          return (
            <DateSheet
              value={value.startDate as Date}
              onSelect={(val: Date) => onSelect("startDate", val)}
              onDone={onClose}
            />
          );

        case "FREQUENCY":
          return (
            <FrequencySheet
              selected={value.frequency}
              onSelect={(val: string) => onSelect("frequency", val)}
              onDone={onClose}
            />
          );

        case "REMIND_ME":
          return (
            <ReminderSheet
              selected={value.remindMe}
              onSelect={(val: string) => onSelect("remindMe", val)}
              onDone={onClose}
            />
          );

        default:
          return null;
      }
    };

    return (
      <BottomSheetModal
        ref={ref}
        snapPoints={snapPoints}
        backdropComponent={renderBackdrop}
        onDismiss={onClose}
        keyboardBehavior="interactive"
        keyboardBlurBehavior="restore"
        topInset={insets.top}
      >
        <BottomSheetView style={styles.container}>
          {renderContent()}
        </BottomSheetView>
      </BottomSheetModal>
    );
  }
);

export default AppBottomSheet;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: horizontalScale(16),
  },
});
