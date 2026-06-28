import React, { useState, useEffect } from 'react';
import { View, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import { DataTable, Text, Button } from 'react-native-paper';
import { supabase } from '../services/supabase';

export default function OxyScreen() {
  const [oxyList, setOxyList] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => { fetchOxy(); }, []);

  const fetchOxy = async () => {
    setLoading(true);
    // Simple fetch, to be replaced by actual logic handling year/quarter later
    const { data } = await supabase.from('users').select('name, oxy_score').order('oxy_score', { ascending: false }).limit(20);
    if (data) setOxyList(data);
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      {loading ? <ActivityIndicator size="large" style={{ marginTop: 20 }}/> : (
        <ScrollView horizontal>
          <DataTable style={styles.table}>
            <DataTable.Header>
              <DataTable.Title>Người dùng</DataTable.Title>
              <DataTable.Title numeric>Điểm OXY</DataTable.Title>
            </DataTable.Header>
            {oxyList.map((item, idx) => (
              <DataTable.Row key={idx}>
                <DataTable.Cell>{item.name || 'Unknown'}</DataTable.Cell>
                <DataTable.Cell numeric>{item.oxy_score || 0}</DataTable.Cell>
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
  table: { width: 500 }
});
