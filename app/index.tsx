import { TrueSheet } from "@lodev09/react-native-true-sheet";
import { useRef, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const sheetRef = useRef<TrueSheet>(null);
  const [options, setOptions] = useState<number[]>([]);

  const openSheet = async (options: number[]) => {
    setOptions(options);
    await sheetRef.current?.present();
  };

  const closeSheet = async () => {
    setOptions([]);
    await sheetRef.current?.dismiss();
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Pressable onPress={() => openSheet([1, 2])} style={styles.button}>
        <Text>show 2</Text>
      </Pressable>
      <Pressable
        onPress={() => openSheet([1, 2, 3, 4, 5, 6])}
        style={styles.button}
      >
        <Text>show 6</Text>
      </Pressable>
      <TrueSheet ref={sheetRef} detents={["auto"]} cornerRadius={24}>
        <FlatList
          nestedScrollEnabled
          data={options}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            return (
              <Pressable
                style={styles.button}
                onPress={(e) => {
                  console.log(item);
                }}
              >
                <Text>item #{item}</Text>
              </Pressable>
            );
          }}
        />
      </TrueSheet>
    </View>
  );
}
const styles = StyleSheet.create({
  button: {
    padding: 10,
    margin: 10,
    borderWidth: 2,
  },
});
