import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";
import { properties } from "../../data/properties";

export default function PropertyList() {
  const router = useRouter();

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <TouchableOpacity
        onPress={() => router.push(`/property/${item.id}`)}
      >
        <Image source={{ uri: item.image }} style={styles.image} />
        <View style={styles.ratingBadge}>
          <Text style={styles.ratingText}>⭐ {item.rating}</Text>
        </View>
      </TouchableOpacity>

      <View style={styles.cardContent}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>{item.title}</Text>
          {item.verified && (
            <Text style={styles.verified}>✔ Verified</Text>
          )}
        </View>

        <Text style={styles.location}>
          📍 {item.location}, India
        </Text>

        <View style={styles.bottomRow}>
          <Text style={styles.price}>{item.price}</Text>
          <TouchableOpacity
            style={styles.viewButton}
            onPress={() =>
              router.push(`/property/${item.id}`)
            }
          >
            <Text style={styles.viewText}>
              View Details
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <FlatList
      data={properties}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{ padding: 15 }}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    marginBottom: 20,
    overflow: "hidden",
    elevation: 6,
  },
  image: { width: "100%", height: 220 },
  ratingBadge: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  ratingText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  cardContent: { padding: 14 },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  title: { fontSize: 17, fontWeight: "bold" },
  verified: {
    fontSize: 12,
    color: "#2E7D32",
    fontWeight: "600",
  },
  location: {
    fontSize: 13,
    color: "#777",
    marginVertical: 6,
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2E7D32",
  },
  viewButton: {
    backgroundColor: "#2E7D32",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  viewText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "600",
  },
});