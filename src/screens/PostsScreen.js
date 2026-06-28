import React, { useState, useEffect } from 'react';
import { View, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import { DataTable, Searchbar, Text } from 'react-native-paper';
import { supabase } from '../services/supabase';

export default function PostsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, [searchQuery]);

  const fetchPosts = async () => {
    setLoading(true);
    let query = supabase.from('posts').select('*').limit(10);
    if (searchQuery) query = query.ilike('title', `%${searchQuery}%`);
    const { data, error } = await query;
    if (data) setPosts(data);
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Searchbar placeholder="Tìm tiêu đề..." onChangeText={setSearchQuery} value={searchQuery} style={styles.search} />
      {loading ? <ActivityIndicator size="large" style={{ marginTop: 20 }}/> : (
        <ScrollView horizontal>
          <DataTable style={styles.table}>
            <DataTable.Header>
              <DataTable.Title style={{width: 200}}>Tiêu đề</DataTable.Title>
              <DataTable.Title>Feed</DataTable.Title>
              <DataTable.Title>Vote</DataTable.Title>
            </DataTable.Header>
            {posts.map((post) => (
              <DataTable.Row key={post.id}>
                <DataTable.Cell style={{width: 200}}>{post.title || 'No title'}</DataTable.Cell>
                <DataTable.Cell>{post.feed_score || 0}</DataTable.Cell>
                <DataTable.Cell>{post.vote_score || 0}</DataTable.Cell>
              </DataTable.Row>
            ))}
          </DataTable>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  search: { margin: 10 },
  table: { width: 600 }
});
