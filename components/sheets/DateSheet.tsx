import { AppString, verticalScale } from "@/constants";
import { SheetHeaderType } from "@/interface";
import DateTimePicker from "@react-native-community/datetimepicker";
import React, { useState } from "react";
import { Platform, StyleSheet, View } from "react-native";
import SheetHeader from "./SheetHeader";

const DateSheet: React.FC<SheetHeaderType<Date>> = ({
  onDone,
  value,
  onSelect,
}) => {
  const [date, setDate] = useState(value ?? new Date());

  const onChange = (_: any, selectedDate?: Date) => {
    if (selectedDate) {
      setDate(selectedDate);
    }
    if (Platform.OS === "android") {
      if (selectedDate) { 
        onDone();
        onSelect && onSelect(selectedDate);
      }
    }
  };
  const onDonePress = () => {
    onDone();
    onSelect && onSelect(date);
  };

  return (
    <View>
      <SheetHeader title={AppString.start_date} onDone={onDonePress} />
      <DateTimePicker
        value={date}
        mode="date"
        display="spinner"
        onChange={onChange}
        style={styles.datePicker}
      />
      <View style={styles.footer} />
    </View>
  );
};

export default DateSheet;

const styles = StyleSheet.create({
  datePicker: {
    marginTop: verticalScale(20),
  },
  footer: {
    height: verticalScale(20),
  },
});
