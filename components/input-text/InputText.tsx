import {
  Colors,
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/constants";
import { BottomSheetTextInput } from "@gorhom/bottom-sheet";
import React from "react";
import { Image, KeyboardTypeOptions, StyleSheet, View } from "react-native";

interface Props {
  icon: any;
  value: string;
  onChangeText?: (text: string) => void;
  keyboardType: KeyboardTypeOptions;
}
const InputText: React.FC<Props> = ({
  icon,
  value,
  onChangeText,
  keyboardType,
}) => {
  return (
    <View style={styles.container}>
      <Image source={icon} style={styles.searchIcon} />
      <BottomSheetTextInput
        value={value}
        onChangeText={onChangeText}
        style={styles.inputStyle}
        placeholder="Search"
        keyboardType={keyboardType}
      />
    </View>
  );
};

export default InputText;

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: moderateScale(12),
    flexDirection: "row",
    alignItems: "center",
    borderColor: Colors.gray,
    paddingVertical: verticalScale(11),
    paddingHorizontal: horizontalScale(16),
    gap: moderateScale(10),
  },
  inputStyle: {
    flex: 1,
  },
  searchIcon: {
    height: verticalScale(22),
    width: verticalScale(22),
  },
});
