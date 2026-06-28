# Dashboard MD3 Dark Mode Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Nâng cấp giao diện thành Material Design 3 với chế độ Dark Mode tự động thông qua `react-native-paper`.

**Architecture:** Sử dụng `useColorScheme` của React Native để phát hiện chế độ sáng/tối. Bọc app trong `PaperProvider` và `ThemeProvider` (React Navigation) với các theme MD3 tương ứng màu Indigo.

**Tech Stack:** React Native, Expo, React Native Paper v5 (MD3), React Navigation v7.

## Global Constraints

- Chỉ chỉnh sửa giao diện, không làm ảnh hưởng đến luồng điều hướng và logic lấy dữ liệu hiện tại của app.
- Giao diện phải tương thích tốt với cả chế độ Light và Dark.
- Sử dụng `MaterialCommunityIcons` cho các thẻ (Cards).

---

### Task 1: Thiết lập Theme Sáng/Tối tại App.js

**Files:**
- Modify: `App.js`

**Interfaces:**
- Consumes: `useColorScheme` từ `react-native`, `MD3LightTheme`, `MD3DarkTheme` từ `react-native-paper`.
- Produces: Cung cấp theme toàn cục cho app.

- [ ] **Step 1: Viết mã nguồn thay đổi Theme**
Mở file `App.js` và thêm logic lấy `colorScheme`, sau đó áp dụng vào `PaperProvider` và `NavigationContainer`.

```javascript
import 'react-native-gesture-handler';
import React from 'react';
import { useColorScheme } from 'react-native';
import { NavigationContainer, DarkTheme as NavigationDarkTheme, DefaultTheme as NavigationDefaultTheme } from '@react-navigation/native';
import { Provider as PaperProvider, MD3LightTheme, MD3DarkTheme, adaptNavigationTheme } from 'react-native-paper';
import DrawerNavigator from './src/navigation/DrawerNavigator';

// Đồng bộ theme giữa Paper và Navigation
const { LightTheme, DarkTheme } = adaptNavigationTheme({
  reactNavigationLight: NavigationDefaultTheme,
  reactNavigationDark: NavigationDarkTheme,
});

// Tùy chỉnh màu Indigo
const CustomLightTheme = {
  ...MD3LightTheme,
  ...LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    ...LightTheme.colors,
    primary: '#3F51B5', // Indigo
  },
};

const CustomDarkTheme = {
  ...MD3DarkTheme,
  ...DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    ...DarkTheme.colors,
    primary: '#7986CB', // Light Indigo cho Dark Mode
  },
};

export default function App() {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? CustomDarkTheme : CustomLightTheme;

  return (
    <PaperProvider theme={theme}>
      <NavigationContainer theme={theme}>
        <DrawerNavigator />
      </NavigationContainer>
    </PaperProvider>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add App.js
git commit -m "feat: configure MD3 dark and light themes with indigo color"
```

---

### Task 2: Nâng cấp DashboardScreen.js sang giao diện MD3

**Files:**
- Modify: `src/screens/DashboardScreen.js`

**Interfaces:**
- Consumes: Biến theme từ `useTheme()` của `react-native-paper`.
- Produces: Màn hình quản trị đẹp mắt.

- [ ] **Step 1: Viết mã nguồn cập nhật giao diện Dashboard**
Cập nhật file `src/screens/DashboardScreen.js` sử dụng icon và màu sắc từ theme.

```javascript
import React, { useEffect, useState } from 'react';
import { View, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import { Card, Text, Title, useTheme, Avatar } from 'react-native-paper';
import { supabase } from '../services/supabase';

export default function DashboardScreen() {
  const [stats, setStats] = useState({ users: 0, posts: 0, allInteractions: 0, todayInteractions: 0 });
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
      setStats({ users: usersCount || 0, posts: postsCount || 0, allInteractions: 0, todayInteractions: 0 });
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
        <Card style={styles.card} mode="elevated">
          <Card.Title 
            title="Người dùng" 
            left={(props) => <Avatar.Icon {...props} icon="account-group" />} 
          />
          <Card.Content>
            <Text variant="displaySmall" style={styles.valueText}>{stats.users}</Text>
          </Card.Content>
        </Card>
        
        <Card style={styles.card} mode="elevated">
          <Card.Title 
            title="Bài viết" 
            left={(props) => <Avatar.Icon {...props} icon="file-document-multiple" />} 
          />
          <Card.Content>
            <Text variant="displaySmall" style={styles.valueText}>{stats.posts}</Text>
          </Card.Content>
        </Card>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: { width: '48%', marginBottom: 12 },
  valueText: { fontWeight: 'bold', marginTop: 10 }
});
```

- [ ] **Step 2: Commit**

```bash
git add src/screens/DashboardScreen.js
git commit -m "feat: upgrade dashboard UI to MD3 with icons and typography"
```
