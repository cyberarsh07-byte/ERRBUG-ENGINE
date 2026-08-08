import { RepairPreset } from '../types';

export const REPAIR_PRESETS: RepairPreset[] = [
  {
    id: 'null-pointer-map',
    title: 'Cannot read properties of null (reading map)',
    category: 'Runtime Error',
    filename: 'src/components/UserList.tsx',
    language: 'typescript',
    buggyCode: `import React, { useEffect, useState } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
}

export function UserList({ fetchUsers }: { fetchUsers: () => Promise<User[]> }) {
  const [users, setUsers] = useState<User[] | null>(null);

  useEffect(() => {
    fetchUsers().then((data) => setUsers(data));
  }, []);

  return (
    <div className="user-list">
      <h2>Team Members</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name} ({user.email})</li>
        ))}
      </ul>
    </div>
  );
}`,
    stackTrace: `TypeError: Cannot read properties of null (reading 'map')
    at UserList (UserList.tsx:18:21)
    at renderWithHooks (react-dom.development.js:16305)
    at mountIndeterminateComponent (react-dom.development.js:20074)`,
    issueDescription: 'Component crashes during initial render because state is initialized to null before fetch completes.'
  },
  {
    id: 'async-unhandled-rejection',
    title: 'Unhandled Promise Rejection & Nested Property Lookup',
    category: 'Async / Concurrency',
    filename: 'src/services/apiClient.ts',
    language: 'typescript',
    buggyCode: `export async function fetchAccountData(userId: string) {
  const response = await fetch(\`/api/users/\${userId}\`);
  const json = await response.json();
  
  // Risk: Missing subscription or billing nested object causes fatal crashes
  const activePlan = json.subscription.plan.name;
  const billingAmount = json.billing.history[0].amount;

  return {
    name: json.profile.name,
    plan: activePlan,
    lastInvoice: billingAmount,
  };
}`,
    stackTrace: `UnhandledPromiseRejectionWarning: TypeError: Cannot read property 'plan' of undefined
    at fetchAccountData (apiClient.ts:7:35)
    at async processUserAccount (accountController.ts:14:20)`,
    issueDescription: 'API responses with incomplete user profile payloads crash node backend with unhandled promise rejections.'
  },
  {
    id: 'memory-leak-scroll',
    title: 'Memory Leak: Unremoved Event Listener on Unmount',
    category: 'Memory Leak',
    filename: 'src/hooks/useWindowScroll.ts',
    language: 'typescript',
    buggyCode: `import { useEffect, useState } from 'react';

export function useWindowScroll() {
  const [scrollPos, setScrollPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      setScrollPos({ x: window.scrollX, y: window.scrollY });
    };

    window.addEventListener('scroll', handleScroll);
    // Missing return cleanup function!
  }, []);

  return scrollPos;
}`,
    stackTrace: `Warning: Can't perform a React state update on an unmounted component. This is a no-op, but it indicates a memory leak in your application.
    at setScrollPos (useWindowScroll.ts:8:11)`,
    issueDescription: 'Event listener persists after component unmounts, attempting state updates on unmounted React nodes.'
  },
  {
    id: 'react-infinite-loop',
    title: 'React Infinite Re-render Loop',
    category: 'React / State',
    filename: 'src/components/DashboardMetrics.tsx',
    language: 'typescript',
    buggyCode: `import React, { useState, useEffect } from 'react';

export function DashboardMetrics({ config }: { config: { threshold: number } }) {
  const [data, setData] = useState({ total: 10, items: [{ score: 85 }, { score: 40 }] });
  const [filtered, setFiltered] = useState<any[]>([]);

  useEffect(() => {
    const result = data.items.filter((i) => i.score > config.threshold);
    setFiltered(result);
  }, [data, config]); // Unstable object reference causes continuous re-evaluations

  return (
    <div>
      <p>Filtered count: {filtered.length}</p>
    </div>
  );
}`,
    stackTrace: `Uncaught Error: Too many re-renders. React limits the number of renders to prevent an infinite loop.
    at checkForNestedUpdates (react-dom.development.js:27362)`,
    issueDescription: 'Unmemoized config object in dependency array triggers endless re-renders.'
  },
  {
    id: 'out-of-bounds-nan',
    title: 'Array Index Out-of-Bounds Resulting in NaN',
    category: 'Type Safety',
    filename: 'src/utils/mathUtils.ts',
    language: 'typescript',
    buggyCode: `export function calculateAverageRecentSales(prices: number[], count: number = 5): number {
  let sum = 0;
  for (let i = 0; i < count; i++) {
    sum += prices[prices.length - 1 - i]; // Out of bounds when prices.length < count!
  }
  return sum / count;
}`,
    stackTrace: `Logical Error: Returns NaN when prices array has fewer elements than count argument.
    e.g. calculateAverageRecentSales([100, 200], 5) => NaN`,
    issueDescription: 'Out of bounds array indexing accesses undefined elements, adding undefined to sum resulting in NaN propagation.'
  }
];
