import {
  AppBottomSheet,
  Header,
  PrimaryButton,
  SectionCard,
  SelectedApp,
  SubscriptionItem,
} from "@/components";
import { AppString, Colors, horizontalScale } from "@/constants";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSubscription } from "./hooks/useSubscription";

export default function Subscription() {
  const {
    activeSheet,
    form,
    updateField,
    appSection,
    bottomSheetModalRef,
    openSheet,
    scheduleSection,
    onDeletePress,
    onClose,
    onSelect,
    onBackPress,
    onSavePress,
  } = useSubscription();

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <Header onBackPress={onBackPress} onSavePress={onSavePress} />

      <SelectedApp selectedApp={form.app} selectedAmount={form.amount} />

      <ScrollView style={styles.scrollStyle}>
        <SectionCard>
          {appSection.map((item, index) => (
            <SubscriptionItem
              key={item.id}
              {...item}
              onPress={
                item.type !== "switch" ? () => openSheet(item.id) : undefined
              }
              showDivider={index !== appSection.length - 1}
              onToggle={
                item.type === "switch"
                  ? (val) => updateField(item.id as any, val)
                  : undefined
              }
            />
          ))}
        </SectionCard>

        <SectionCard>
          {scheduleSection.map((item, index) => (
            <SubscriptionItem
              key={item.id}
              {...item}
              onPress={
                item.type !== "switch" ? () => openSheet(item.id) : undefined
              }
              showDivider={index !== scheduleSection.length - 1}
              onToggle={
                item.type === "switch"
                  ? (val) => updateField(item.id as any, val)
                  : undefined
              }
            />
          ))}
        </SectionCard>
      </ScrollView>
      <PrimaryButton onPress={onDeletePress} title={AppString.delete} />

      <AppBottomSheet
        ref={bottomSheetModalRef}
        snapPoints={["75%"]}
        activeSheet={activeSheet}
        value={form}
        onSelect={onSelect}
        onClose={onClose}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgColor,
    paddingHorizontal: horizontalScale(16),
  },
  scrollStyle: {
    flexGrow: 0,
  },
});
