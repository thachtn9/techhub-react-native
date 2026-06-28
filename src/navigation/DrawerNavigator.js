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
