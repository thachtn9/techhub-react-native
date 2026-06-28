# TechHub Admin App Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a React Native Expo app for managing TechHub extension data with Supabase, featuring a drawer-navigated dashboard with statistics, post management, user management, and OXY points tracking.

**Architecture:** React Native Expo app using Drawer Navigation. UI components from React Native Paper. Data fetched directly from Supabase. State managed locally within screens.

**Tech Stack:** React Native (Expo), React Navigation (Drawer), React Native Paper, Supabase-js.

## Global Constraints

- Must run via Expo (`npx expo start`)
- Use `@supabase/supabase-js` for database interaction.
- Use `react-native-paper` for standard UI components.
- Path root is `E:\THACH\source\TECHHUB\techhub-react-native`

---

### Task 1: Project Initialization and Setup

**Files:**
- Create: `package.json`, `app.json`, `App.js` (via Expo CLI)
- Create: `babel.config.js`
- Create: `src/services/supabase.js`
- Create: `src/utils/config.js`

**Interfaces:**
- Produces: Base project structure and dependencies.

- [ ] **Step 1: Initialize Expo project in current directory**

```bash
npx -y create-expo-app@latest ./ -t expo-template-blank
```

- [ ] **Step 2: Install dependencies**

```bash
npm install react-native-paper @react-navigation/native @react-navigation/drawer react-native-gesture-handler react-native-reanimated react-native-safe-area-context @react-native-community/datetimepicker @supabase/supabase-js
```
```bash
npx expo install react-native-screens react-native-safe-area-context
```

- [ ] **Step 3: Setup Reanimated plugin in Babel**

Modify `babel.config.js`:
```javascript
module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: ['react-native-reanimated/plugin'],
  };
};
```

- [ ] **Step 4: Create Supabase Config Utility**

Create `src/utils/config.js` (dummy config to be replaced by user):
```javascript
export const SUPABASE_URL = "https://your-project-id.supabase.co";
export const SUPABASE_ANON_KEY = "your-anon-key";
```

- [ ] **Step 5: Setup Supabase Client**

Create `src/services/supabase.js`:
```javascript
import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '../utils/config';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
```

- [ ] **Step 6: Commit**

```bash
git add .
git commit -m "chore: initialize expo project, add dependencies and supabase client"
```

### Task 2: Implement Navigation Shell

**Files:**
- Create: `src/navigation/DrawerNavigator.js`
- Create: `src/screens/DashboardScreen.js`
- Create: `src/screens/PostsScreen.js`
- Create: `src/screens/UsersScreen.js`
- Create: `src/screens/OxyScreen.js`
- Modify: `App.js`

**Interfaces:**
- Consumes: Navigation libraries, React Native Paper Provider.
- Produces: App structure with working drawer and blank screens.

- [ ] **Step 1: Create blank screens**

Create `src/screens/DashboardScreen.js` (repeat similarly for `PostsScreen.js`, `UsersScreen.js`, `OxyScreen.js`):
```javascript
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function DashboardScreen() {
  return (
    <View style={styles.container}>
      <Text>Dashboard Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});
```

- [ ] **Step 2: Create Drawer Navigator**

Create `src/navigation/DrawerNavigator.js`:
```javascript
import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import DashboardScreen from '../screens/DashboardScreen';
import PostsScreen from '../screens/PostsScreen';
import UsersScreen from '../screens/UsersScreen';
import OxyScreen from '../screens/OxyScreen';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator initialRouteName="Dashboard">
      <Drawer.Screen name="Dashboard" component={DashboardScreen} options={{ title: 'Thống kê' }} />
      <Drawer.Screen name="Posts" component={PostsScreen} options={{ title: 'Bài viết' }} />
      <Drawer.Screen name="Users" component={UsersScreen} options={{ title: 'Người dùng' }} />
      <Drawer.Screen name="Oxy" component={OxyScreen} options={{ title: 'Thống kê OXY' }} />
    </Drawer.Navigator>
  );
}
```

- [ ] **Step 3: Setup App.js with Providers**

Modify `App.js`:
```javascript
import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { Provider as PaperProvider } from 'react-native-paper';
import DrawerNavigator from './src/navigation/DrawerNavigator';

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <DrawerNavigator />
      </NavigationContainer>
    </PaperProvider>
  );
}
```

- [ ] **Step 4: Commit**

```bash
git add src/ App.js
git commit -m "feat: setup drawer navigation and base screens"
```

### Task 3: Dashboard Screen UI & Logic

**Files:**
- Modify: `src/screens/DashboardScreen.js`

**Interfaces:**
- Consumes: `supabase` from `src/services/supabase.js`.

- [ ] **Step 1: Implement stats fetching logic & UI**

Modify `src/screens/DashboardScreen.js`:
```javascript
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
```

- [ ] **Step 2: Commit**

```bash
git add src/screens/DashboardScreen.js
git commit -m "feat: implement dashboard stats fetching and UI"
```

### Task 4: Posts Screen

**Files:**
- Modify: `src/screens/PostsScreen.js`

**Interfaces:**
- Consumes: `supabase` from `src/services/supabase.js`.

- [ ] **Step 1: Implement DataTable and Data fetching**

Modify `src/screens/PostsScreen.js`:
```javascript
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
```

- [ ] **Step 2: Commit**

```bash
git add src/screens/PostsScreen.js
git commit -m "feat: implement posts datatable with search"
```

### Task 5: Users Screen

**Files:**
- Modify: `src/screens/UsersScreen.js`

**Interfaces:**
- Consumes: `supabase` from `src/services/supabase.js`.

- [ ] **Step 1: Implement Users List with Switch**

Modify `src/screens/UsersScreen.js`:
```javascript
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
    const { data } = await supabase.from('users').select('*').limit(15);
    if (data) setUsers(data);
    setLoading(false);
  };

  const toggleAdmin = async (userId, currentStatus) => {
    await supabase.from('users').update({ is_admin: !currentStatus }).eq('id', userId);
    fetchUsers();
  };

  return (
    <View style={styles.container}>
      {loading ? <ActivityIndicator size="large" style={{ marginTop: 20 }}/> : (
        <ScrollView horizontal>
          <DataTable style={styles.table}>
            <DataTable.Header>
              <DataTable.Title style={{width: 150}}>Người dùng</DataTable.Title>
              <DataTable.Title>Quyền Admin</DataTable.Title>
            </DataTable.Header>
            {users.map((u) => (
              <DataTable.Row key={u.id}>
                <DataTable.Cell style={{width: 150}}>{u.username || u.name}</DataTable.Cell>
                <DataTable.Cell>
                  <Switch value={u.is_admin} onValueChange={() => toggleAdmin(u.id, u.is_admin)} />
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
```

- [ ] **Step 2: Commit**

```bash
git add src/screens/UsersScreen.js
git commit -m "feat: implement users datatable and admin toggle"
```

### Task 6: Oxy Screen

**Files:**
- Modify: `src/screens/OxyScreen.js`

**Interfaces:**
- Consumes: `supabase` from `src/services/supabase.js`.

- [ ] **Step 1: Implement Oxy List**

Modify `src/screens/OxyScreen.js`:
```javascript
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
```

- [ ] **Step 2: Commit**

```bash
git add src/screens/OxyScreen.js
git commit -m "feat: implement oxy rankings screen"
```
