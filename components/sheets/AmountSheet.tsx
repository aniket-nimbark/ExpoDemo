import { Icons } from "@/assets";
import { AppString, verticalScale } from "@/constants";
import { SheetHeaderType } from "@/interface";
import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { InputText } from "../input-text";
import SheetHeader from "./SheetHeader";

const AmountSheet: React.FC<SheetHeaderType> = ({
  onDone,
  value,
  onSelect,
}) => {
  const [amount, setAmount] = useState(value);

  useEffect(() => {
    setAmount(value === "0.00" ? "" : value);
  }, [value]);

  const onDonePress = () => {
    onDone();
    onSelect && onSelect(amount === "" ? "0.00" : amount ?? "");
  };

  return (
    <View>
      <SheetHeader title={AppString.amount} onDone={onDonePress} />
      <InputText
        icon={Icons.money_ic}
        value={amount ?? ""}
        onChangeText={(text) => setAmount(text)}
        keyboardType="number-pad"
      />
      <View style={styles.footer} />
    </View>
  );
};

export default AmountSheet;

const styles = StyleSheet.create({
  footer: {
    height: verticalScale(20),
  },
});
