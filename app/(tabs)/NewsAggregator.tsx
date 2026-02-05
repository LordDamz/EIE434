import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface NewsItem {
  title: string;
  description: string;
  url: string;
  urlToImage?: string;
  publishedAt: string;
  source: {
    name: string;
  };
}

const NewsAggregator = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await fetch(
          "https://newsapi.org/v2/top-headlines?country=us&apiKey=381fc825b3a14a738d24147f5d237ef1",
        );
        const data = await response.json();

        if (data.status === "ok") {
          setNews(data.articles);
        } else {
          console.error("Error fetching news:", data.message);
        }
      } catch (error) {
        console.error("Error fetching news:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  const renderNewsItem = ({ item }: { item: NewsItem }) => (
    <TouchableOpacity
      style={styles.newsCard}
      activeOpacity={0.9}
      onPress={() => Linking.openURL(item.url)}
    >
      <Text style={styles.newsTitle}>{item.title}</Text>

      {item.description ? (
        <Text style={styles.newsDescription}>{item.description}</Text>
      ) : null}

      <View style={styles.metaRow}>
        <Text style={styles.newsSource}>{item.source.name}</Text>
        <Text style={styles.newsDate}>
          {new Date(item.publishedAt).toLocaleDateString()}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>TOP HEADLINES</Text>

      {loading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#22d3ee" />
        </View>
      ) : (
        <FlatList
          data={news}
          keyExtractor={(_, index) => index.toString()}
          renderItem={renderNewsItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 22,
    marginHorizontal: 18,
    marginBottom: 28,
    borderRadius: 22,
    backgroundColor: "#0b0f1a",

    // Android
    elevation: 10,

    // iOS
    shadowColor: "#22d3ee",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
  },

  header: {
    fontSize: 24,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 22,
    color: "#22d3ee",
    letterSpacing: 1.8,
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  listContent: {
    paddingBottom: 16,
  },

  newsCard: {
    backgroundColor: "#111827",
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,

    borderWidth: 1,
    borderColor: "#1f2933",

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
  },

  newsTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#f9fafb",
    marginBottom: 10,
    lineHeight: 24,
  },

  newsDescription: {
    fontSize: 14,
    color: "#9ca3af",
    marginBottom: 14,
    lineHeight: 21,
  },

  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  newsSource: {
    fontSize: 12,
    fontWeight: "600",
    color: "#22d3ee",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },

  newsDate: {
    fontSize: 12,
    color: "#6b7280",
  },
});

export default NewsAggregator;
