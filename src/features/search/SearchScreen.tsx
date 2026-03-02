import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { useSearchStore } from '../../store/useSearchStore';
import { apiGet } from '../../services/apiClient';

type SearchResult = {
  id: string;
  title: string;
  subtitle?: string;
};

const SKELETON_ITEMS = Array.from({ length: 6 }).map((_, i) => i);

export const SearchScreen: React.FC = () => {
  const { query, setQuery, recent, addRecent, trending } = useSearchStore();
  const [localQuery, setLocalQuery] = useState(query);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<SearchResult[]>([]);

  // Debounced search (500ms)
  useEffect(() => {
    if (!localQuery.trim()) {
      setResults([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const handle = setTimeout(() => {
      void performSearch(localQuery.trim());
    }, 500);

    return () => clearTimeout(handle);
  }, [localQuery]);

  const performSearch = async (q: string) => {
    try {
      setQuery(q);
      // Example: call your backend search API
      const data = await apiGet<SearchResult[]>(`search?q=${encodeURIComponent(q)}`);
      setResults(data);
      addRecent(q);
    } catch (e) {
      // On error, just clear results for now
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const showSuggestions = useMemo(() => !localQuery.trim(), [localQuery]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Search</Text>

      <View style={styles.searchBar}>
        <TextInput
          value={localQuery}
          onChangeText={setLocalQuery}
          placeholder="What do you want to listen to?"
          placeholderTextColor="#777"
          style={styles.input}
        />
      </View>

      {showSuggestions ? (
        <View style={{ flex: 1 }}>
          {recent.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Recent searches</Text>
              <View style={styles.chipRow}>
                {recent.map((item) => (
                  <TouchableOpacity
                    key={item}
                    style={styles.chip}
                    onPress={() => setLocalQuery(item)}
                  >
                    <Text style={styles.chipText}>{item}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Trending</Text>
            <View style={styles.chipRow}>
              {trending.map((item) => (
                <TouchableOpacity
                  key={item}
                  style={[styles.chip, { backgroundColor: '#333' }]}
                  onPress={() => setLocalQuery(item)}
                >
                  <Text style={styles.chipText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      ) : (
        <View style={{ flex: 1 }}>
          {loading ? (
            <FlatList
              data={SKELETON_ITEMS}
              keyExtractor={(i) => `s-${i}`}
              renderItem={() => (
                <View style={styles.skeletonRow}>
                  <View style={styles.skeletonThumb} />
                  <View style={{ flex: 1 }}>
                    <View style={styles.skeletonLine} />
                    <View style={[styles.skeletonLine, { width: '40%', marginTop: 8 }]} />
                  </View>
                </View>
              )}
            />
          ) : (
            <FlatList
              data={results}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View style={styles.resultRow}>
                  <View style={styles.resultThumb} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.resultTitle}>{item.title}</Text>
                    {item.subtitle ? (
                      <Text style={styles.resultSubtitle}>{item.subtitle}</Text>
                    ) : null}
                  </View>
                </View>
              )}
              ListEmptyComponent={
                <Text style={styles.emptyText}>No results found for "{localQuery}".</Text>
              }
            />
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', padding: 16 },
  title: { color: '#fff', fontSize: 24, fontWeight: '700', marginBottom: 16 },
  searchBar: {
    backgroundColor: '#121212',
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginBottom: 16,
  },
  input: { color: '#fff', fontSize: 14 },
  section: { marginBottom: 16 },
  sectionTitle: { color: '#fff', fontSize: 16, fontWeight: '600', marginBottom: 8 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#222',
  },
  chipText: { color: '#fff', fontSize: 13 },
  skeletonRow: {
    flexDirection: 'row',
    paddingVertical: 10,
    alignItems: 'center',
  },
  skeletonThumb: {
    width: 48,
    height: 48,
    borderRadius: 4,
    backgroundColor: '#222',
    marginRight: 10,
  },
  skeletonLine: {
    height: 10,
    borderRadius: 4,
    backgroundColor: '#222',
    width: '70%',
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  resultThumb: {
    width: 48,
    height: 48,
    borderRadius: 4,
    backgroundColor: '#222',
    marginRight: 10,
  },
  resultTitle: { color: '#fff', fontSize: 14 },
  resultSubtitle: { color: '#999', fontSize: 12 },
  emptyText: { color: '#999', marginTop: 16 },
});

