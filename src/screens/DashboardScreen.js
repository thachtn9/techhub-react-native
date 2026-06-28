import React, { useEffect, useState } from 'react';
import { View, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import { Card, Text, Title } from 'react-native-paper';
import { supabase } from '../services/supabase';

export default function DashboardScreen() {
  const [stats, setStats] = useState({ users: 0, posts: 0, allInteractions: 0, todayInteractions: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const { count: usersCount } = await supabase.from('users').select('*', { count: 'exact', head: true });
      const { count: postsCount } = await supabase.from('posts').select('*', { count: 'exact', head: true });
      // Simplified mock query for interactions, adapt to actual schema
      setStats({ users: usersCount || 0, posts: postsCount || 0, allInteractions: 0, todayInteractions: 0 });
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" /></View>;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.grid}>
        <Card style={styles.card}><Card.Content><Title>Người dùng</Title><Text>{stats.users}</Text></Card.Content></Card>
        <Card style={styles.card}><Card.Content><Title>Bài viết</Title><Text>{stats.posts}</Text></Card.Content></Card>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: { width: '48%', marginBottom: 10 }
});
