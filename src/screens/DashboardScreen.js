import React, { useEffect, useState } from 'react';
import { View, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import { Card, Text, useTheme, Avatar, DataTable } from 'react-native-paper';
import { supabase } from '../services/supabase';

export default function DashboardScreen({ navigation }) {
  const [stats, setStats] = useState({ users: 0, posts: 0, allInteractions: 0, todayInteractions: 0 });
  const [topUsers, setTopUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const theme = useTheme();

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const { count: usersCount } = await supabase.from('users').select('*', { count: 'exact', head: true });
      const { count: postsCount } = await supabase.from('posts').select('*', { count: 'exact', head: true });
      
      const { count: allInteractions } = await supabase.from('interactions').select('*', { count: 'exact', head: true });
      
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const todayStr = today.toISOString();
      const { count: todayInteractions } = await supabase
        .from('interactions')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', todayStr);

      const { data: interactionsData } = await supabase.from('interactions').select('username');
      let userCounts = {};
      if (interactionsData) {
        interactionsData.forEach(item => {
          if (item.username) {
            userCounts[item.username] = (userCounts[item.username] || 0) + 1;
          }
        });
      }
      const top10 = Object.entries(userCounts)
        .map(([username, count]) => ({ username, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 10);
      
      setTopUsers(top10);
      setStats({ 
        users: usersCount || 0, 
        posts: postsCount || 0, 
        allInteractions: allInteractions || 0, 
        todayInteractions: todayInteractions || 0 
      });
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={[styles.center, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.grid}>
        <Card style={styles.card} mode="elevated" onPress={() => navigation.navigate('Users')}>
          <Card.Title 
            title="Người dùng" 
            left={(props) => <Avatar.Icon {...props} icon="account-group" />} 
          />
          <Card.Content>
            <Text variant="displaySmall" style={styles.valueText}>{stats.users}</Text>
          </Card.Content>
        </Card>
        
        <Card style={styles.card} mode="elevated" onPress={() => navigation.navigate('Posts')}>
          <Card.Title 
            title="Bài viết" 
            left={(props) => <Avatar.Icon {...props} icon="file-document-multiple" />} 
          />
          <Card.Content>
            <Text variant="displaySmall" style={styles.valueText}>{stats.posts}</Text>
          </Card.Content>
        </Card>

        <Card style={styles.card} mode="elevated">
          <Card.Title 
            title="Tổng tương tác" 
            left={(props) => <Avatar.Icon {...props} icon="chart-bar" />} 
          />
          <Card.Content>
            <Text variant="displaySmall" style={styles.valueText}>{stats.allInteractions}</Text>
          </Card.Content>
        </Card>

        <Card style={styles.card} mode="elevated">
          <Card.Title 
            title="Tương tác HN" 
            left={(props) => <Avatar.Icon {...props} icon="calendar-today" />} 
          />
          <Card.Content>
            <Text variant="displaySmall" style={styles.valueText}>{stats.todayInteractions}</Text>
          </Card.Content>
        </Card>
      </View>

      <Card style={styles.tableCard} mode="elevated">
        <Card.Title title="Top 10 thành viên tích cực" />
        <DataTable>
          <DataTable.Header>
            <DataTable.Title>Người dùng</DataTable.Title>
            <DataTable.Title numeric>Lượt tương tác</DataTable.Title>
          </DataTable.Header>
          {topUsers.map((user, index) => (
            <DataTable.Row key={index} onPress={() => navigation.navigate('Users')}>
              <DataTable.Cell>{user.username}</DataTable.Cell>
              <DataTable.Cell numeric>{user.count}</DataTable.Cell>
            </DataTable.Row>
          ))}
        </DataTable>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: { width: '48%', marginBottom: 12 },
  valueText: { fontWeight: 'bold', marginTop: 10 },
  tableCard: { marginTop: 10, marginBottom: 20 }
});
