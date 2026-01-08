import { Fonts, Icons } from "@/assets";
import {
  AppString,
  Colors,
  FrequencyOptions,
  moderateScale,
  verticalScale,
} from "@/constants";
import { SheetHeaderType } from "@/interface";
import React from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import SheetHeader from "./SheetHeader";

const FrequencySheet: React.FC<SheetHeaderType> = ({
  onDone,
  onSelect,
  selected,
}) => {
  const renderItem = ({ item, index }: any) => {
    const isLastItem = index === FrequencyOptions.length - 1;
    const isSelected = item.lable === selected;

    return (
      <TouchableOpacity
        onPress={() => onSelect && onSelect(item.lable)}
        style={[styles.itemContainer, isLastItem && styles.lastItem]}
      >
        <Text style={styles.label}>{item.lable}</Text>
        {isSelected && (
          <Image source={Icons.mark_ic} style={styles.checkIcon} />
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View>
      <SheetHeader title={AppString.frequency} onDone={onDone} />

      <FlatList
        data={FrequencyOptions}
        keyExtractor={(item) => item.id?.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.contentContainer}
      />
    </View>
  );
};

export default FrequencySheet;

const styles = StyleSheet.create({
  itemContainer: {
    paddingVertical: verticalScale(18),
    borderBottomWidth: 1,
    borderColor: Colors.borderColor1,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  lastItem: {
    borderBottomWidth: 0,
  },
  label: {
    fontSize: moderateScale(16),
    fontFamily: Fonts.GraphikRegular,
    color: Colors.textColor,
  },
  contentContainer: {
    paddingBottom: verticalScale(20),
  },
  checkIcon: {
    height: verticalScale(17),
    width: verticalScale(17),
  },
});
