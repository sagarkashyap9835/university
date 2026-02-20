import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { properties } from "../../data/properties";

export default function PropertyDetails() {
  const { id } = useLocalSearchParams();

  const property = properties.find(
    (item) => item.id === id
  );

  if (!property) {
    return (
      <View style={styles.center}>
        <Text>Property not found</Text>
      </View>
    );
  }

  const handleBooking = () => {
    Alert.alert(
      "Booking Confirmed 🎉",
      `You have booked ${property.title}`
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={styles.container}>
        <Image
          source={{ uri: property.image }}
          style={styles.image}
        />

        <View style={styles.content}>
          <Text style={styles.title}>
            {property.title}
          </Text>

          <Text style={styles.price}>
            {property.price}
          </Text>

          <Text style={styles.location}>
            📍 {property.location}, India
          </Text>

          <View style={styles.ratingRow}>
            <Text style={styles.rating}>
              ⭐ {property.rating}
            </Text>
            {property.verified && (
              <Text style={styles.verified}>
                ✔ Verified
              </Text>
            )}
          </View>

          <Text style={styles.sectionTitle}>
            Features
          </Text>

          {property.features?.map(
            (feature, index) => (
              <Text key={index} style={styles.feature}>
                • {feature}
              </Text>
            )
          )}
        </View>
      </ScrollView>

      {/* 🔥 Book Now Button Fixed Bottom */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.bookButton}
          onPress={handleBooking}
        >
          <Text style={styles.bookText}>
            Book Now
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f9f4",
  },
  image: {
    width: "100%",
    height: 260,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  price: {
    fontSize: 20,
    color: "#2E7D32",
    marginVertical: 6,
    fontWeight: "600",
  },
  location: {
    color: "#666",
    marginBottom: 10,
  },
  ratingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  rating: {
    fontSize: 14,
    fontWeight: "600",
  },
  verified: {
    color: "#2E7D32",
    fontWeight: "600",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 10,
    marginBottom: 8,
  },
  feature: {
    marginVertical: 4,
    color: "#444",
  },
  bottomBar: {
    padding: 15,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderColor: "#ddd",
  },
  bookButton: {
    backgroundColor: "#2E7D32",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    elevation: 4,
  },
  bookText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});