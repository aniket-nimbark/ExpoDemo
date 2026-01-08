import { Fonts, Icons } from "@/assets";
import {
  AppPickerData,
  AppString,
  Colors,
  moderateScale,
  verticalScale,
} from "@/constants";
import { SheetHeaderType } from "@/interface";
import React, { useMemo, useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { InputText } from "../input-text";
import SheetHeader from "./SheetHeader";

const AppPickerSheet: React.FC<SheetHeaderType> = ({
  selected,
  onSelect,
  onDone,
}) => {
  const [search, setSearch] = useState("");

  const filteredData = useMemo(() => {
    if (!search.trim()) return AppPickerData;

    return AppPickerData.filter((item) =>
      item.lable.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const renderItem = ({ item, index }: any) => {
    const isLastItem = index === AppPickerData.length - 1;
    const isSelected = item.lable === selected;

    return (
      <TouchableOpacity
        onPress={() => onSelect && onSelect(item.lable)}
        style={[styles.itemContainer, isLastItem && styles.lastItem]}
      >
        <View style={styles.leftView}>
          <Image source={item.icon} style={styles.icon} resizeMode="contain" />
          <Text style={styles.lable}>{item.lable}</Text>
        </View>
        {isSelected && <Image source={Icons.mark_ic} style={styles.markIcon} />}
      </TouchableOpacity>
    );
  };

  return (
    <View>
      <SheetHeader title={AppString.app} onDone={onDone} />
      <InputText
        icon={Icons.serach_ic}
        value={search}
        onChangeText={setSearch}
        keyboardType="default"
      />

      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id?.toString()}
        style={styles.list}
        renderItem={renderItem}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.contentContainer}
      />
    </View>
  );
};

export default AppPickerSheet;

const styles = StyleSheet.create({
  list: {
    marginTop: verticalScale(8),
  },
  itemContainer: {
    paddingVertical: verticalScale(12),
    borderBottomWidth: 1,
    borderColor: Colors.borderColor1,
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(10),
  },
  leftView: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(10),
  },
  lastItem: {
    borderBottomWidth: 0,
  },
  icon: {
    height: verticalScale(30),
    width: verticalScale(30),
  },
  lable: {
    fontSize: moderateScale(16),
    color: Colors.textColor,
    fontFamily: Fonts.GraphikRegular,
  },
  contentContainer: {
    paddingBottom: verticalScale(20),
  },
  markIcon: {
    height: verticalScale(17),
    width: verticalScale(17),
  },
});
