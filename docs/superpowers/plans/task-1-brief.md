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
