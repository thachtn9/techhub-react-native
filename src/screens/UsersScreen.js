import React, { useState, useEffect } from 'react';
import { View, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import { DataTable, Searchbar, Switch } from 'react-native-paper';
import { supabase } from '../services/supabase';

export default function UsersScreen() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchUsers(); }, []);

  const fetchUsers = async () => {
    setLoading(true);
    const { data } = await supabase.from('users').select('*').order('id', { ascending: true });
    if (data) setUsers(data);
    setLoading(false);
  };

  const toggleAdmin = async (userId, currentStatus) => {
    setUsers(users.map(u => u.id === userId ? { ...u, is_admin: !currentStatus } : u));
    await supabase.from('users').update({ is_admin: !currentStatus }).eq('id', userId);
  };

  const toggleLock = async (userId, currentStatus) => {
    setUsers(users.map(u => u.id === userId ? { ...u, is_locked: !currentStatus } : u));
    await supabase.from('users').update({ is_locked: !currentStatus }).eq('id', userId);
  };

  return (
    <View style={styles.container}>
      {loading ? <ActivityIndicator size="large" style={{ marginTop: 20 }}/> : (
        <ScrollView horizontal>
          <DataTable style={styles.table}>
            <DataTable.Header>
              <DataTable.Title style={{width: 150}}>Người dùng</DataTable.Title>
              <DataTable.Title>Quyền Admin</DataTable.Title>
              <DataTable.Title>Khóa tài khoản</DataTable.Title>
            </DataTable.Header>
            {users.map((u) => (
              <DataTable.Row key={u.id}>
                <DataTable.Cell style={{width: 150}}>{u.username || u.name}</DataTable.Cell>
                <DataTable.Cell>
                  <Switch value={u.is_admin} onValueChange={() => toggleAdmin(u.id, u.is_admin)} />
                </DataTable.Cell>
                <DataTable.Cell>
                  <Switch value={u.is_locked} onValueChange={() => toggleLock(u.id, u.is_locked)} />
                </DataTable.Cell>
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
  table: { width: 400 }
});
