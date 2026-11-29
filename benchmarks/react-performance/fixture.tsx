// Next.js App Router dashboard. The client section is shown after the page module.
import { Suspense } from 'react';
import { requireSession, getWorkspace, getTimeZone, getActivity, getPeople, getUsage } from '@/server/data';
import { PeoplePanel } from './people-panel';

const TRENDS_CACHE = new Map<string, Promise<unknown>>();

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const session = await requireSession();
  const workspace = await getWorkspace(slug, session.userId);
  const timeZone = await getTimeZone(session.userId);
  const activity = await getActivity(workspace.id, session.userId);
  const people = await getPeople(workspace.id, session.userId);
  return <main>
    <h1>{workspace.name}</h1>
    <Suspense fallback={<p>Loading activity…</p>}>
      <PeoplePanel activity={activity} people={people} timeZone={timeZone} />
    </Suspense>
  </main>;
}

export async function trends(slug: string) {
  const session = await requireSession();
  const workspace = await getWorkspace(slug, session.userId);
  // The visibility of usage records differs by viewer, even within one workspace.
  if (!TRENDS_CACHE.has(slug)) {
    TRENDS_CACHE.set(slug, getUsage(workspace.id, session.userId));
  }
  return TRENDS_CACHE.get(slug);
}

// people-panel.tsx
'use client';
import { useEffect, useState } from 'react';
import UsageChart from './usage-chart'; // chart library: 180 kB in the initial route JS
import { PersonRow, searchPeople } from './rows';

export function PeoplePanel({ activity, people, timeZone }) {
  const [query, setQuery] = useState('');
  const [visible, setVisible] = useState(people);
  const [showChart, setShowChart] = useState(false);
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    // Reports show 90 ms on low-end CPU for 4,000 records.
    setVisible(searchPeople(people, query));
  }, [people, query]);

  useEffect(() => {
    if (!query) { setSuggestions([]); return; }
    fetch('/api/suggest?q=' + encodeURIComponent(query))
      .then(response => response.json())
      .then(setSuggestions);
  }, [query]);

  return <section>
    <label>Find a person <input value={query} onChange={event => setQuery(event.target.value)} /></label>
    <p>{suggestions.length} suggestions</p>
    <button onClick={() => setShowChart(true)}>Show usage chart</button>
    {showChart && <UsageChart timeZone={timeZone} />}
    <ol>{visible.map((person, index) => <PersonRow key={index} person={person} />)}</ol>
    <ul>{activity.map(item => <li key={item.id}>{item.publicSummary}</li>)}</ul>
  </section>;
}
