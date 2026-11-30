import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Cell, ScatterChart, Scatter } from 'recharts';

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(to bottom right, #f8fafc, #f1f5f9)',
    padding: '24px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  },
  maxWidth: {
    maxWidth: '1200px',
    margin: '0 auto'
  },
  header: {
    marginBottom: '32px'
  },
  title: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '8px'
  },
  subtitle: {
    color: '#6b7280',
    fontSize: '14px'
  },
  cardGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px',
    marginBottom: '32px'
  },
  card: {
    background: 'white',
    borderRadius: '12px',
    padding: '20px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    border: '1px solid #f3f4f6'
  },
  cardLabel: {
    color: '#6b7280',
    fontSize: '13px',
    fontWeight: '500',
    marginBottom: '4px'
  },
  cardValue: {
    fontSize: '28px',
    fontWeight: 'bold'
  },
  cardSubtext: {
    color: '#9ca3af',
    fontSize: '11px',
    marginTop: '4px'
  },
  tabs: {
    display: 'flex',
    gap: '8px',
    marginBottom: '24px',
    flexWrap: 'wrap'
  },
  tab: {
    padding: '8px 16px',
    borderRadius: '8px',
    fontWeight: '500',
    fontSize: '14px',
    cursor: 'pointer',
    border: 'none',
    transition: 'all 0.2s'
  },
  tabActive: {
    background: '#4f46e5',
    color: 'white',
    boxShadow: '0 2px 4px rgba(79,70,229,0.3)'
  },
  tabInactive: {
    background: 'white',
    color: '#4b5563',
    border: '1px solid #e5e7eb'
  },
  chartCard: {
    background: 'white',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    border: '1px solid #f3f4f6',
    marginBottom: '24px'
  },
  chartTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: '16px'
  },
  twoCol: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
    gap: '24px',
    marginBottom: '24px'
  },
  threeCol: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '16px',
    marginBottom: '24px'
  },
  gradientCard: {
    background: 'linear-gradient(to right, #4f46e5, #7c3aed)',
    borderRadius: '12px',
    padding: '24px',
    color: 'white',
    marginBottom: '24px'
  },
  gradientCardGreen: {
    background: 'linear-gradient(to right, #22c55e, #10b981)',
    borderRadius: '12px',
    padding: '24px',
    color: 'white',
    marginBottom: '24px'
  },
  gradientCardOrange: {
    background: 'linear-gradient(to right, #f97316, #ef4444)',
    borderRadius: '12px',
    padding: '24px',
    color: 'white',
    marginBottom: '24px'
  },
  findingsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px'
  },
  findingBox: {
    background: 'rgba(255,255,255,0.1)',
    borderRadius: '8px',
    padding: '16px'
  },
  findingTitle: {
    fontWeight: '600',
    marginBottom: '8px'
  },
  findingText: {
    fontSize: '13px',
    opacity: 0.8
  },
  table: {
    width: '100%',
    fontSize: '14px',
    borderCollapse: 'collapse'
  },
  th: {
    textAlign: 'left',
    padding: '12px 16px',
    fontWeight: '600',
    color: '#4b5563',
    borderBottom: '1px solid #e5e7eb'
  },
  td: {
    padding: '12px 16px'
  },
  progressBar: {
    height: '12px',
    background: '#f3f4f6',
    borderRadius: '6px',
    overflow: 'hidden'
  },
  progressFill: {
    height: '100%',
    borderRadius: '6px',
    transition: 'width 0.3s'
  },
  badge: {
    padding: '4px 8px',
    borderRadius: '4px',
    fontSize: '11px',
    fontWeight: '500'
  },
  circleContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column'
  },
  footer: {
    marginTop: '32px',
    textAlign: 'center',
    color: '#9ca3af',
    fontSize: '13px'
  }
};

const COLORS = {
  character: '#6366f1',
  nonChar: '#22c55e',
  direct: '#f97316'
};

const JavaTutorDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const conditionData = [
    { name: 'Character Scaffolded', shortName: 'Character', n: 23, score: 68.7, scoreSD: 23.5, duration: 9.1, messages: 19.7, engagement: 3.65, understanding: 3.74, wouldUseAgain: 82 },
    { name: 'Non-Character Scaffolded', shortName: 'Non-Char', n: 18, score: 72.2, scoreSD: 15.1, duration: 8.7, messages: 20.8, engagement: 3.78, understanding: 3.78, wouldUseAgain: 78 },
    { name: 'Direct Chat', shortName: 'Direct', n: 16, score: 55.0, scoreSD: 27.8, duration: 17.6, messages: 31.9, engagement: 2.81, understanding: 3.38, wouldUseAgain: 75 }
  ];

  const questionData = [
    { question: 'Q1', difficulty: 1, overall: 84, character: 87, nonChar: 94, direct: 69 },
    { question: 'Q2', difficulty: 2, overall: 77, character: 83, nonChar: 100, direct: 44 },
    { question: 'Q3', difficulty: 3, overall: 53, character: 52, nonChar: 50, direct: 56 },
    { question: 'Q4', difficulty: 2, overall: 35, character: 35, nonChar: 28, direct: 44 },
    { question: 'Q5', difficulty: 4, overall: 81, character: 87, nonChar: 89, direct: 62 }
  ];

  const difficultyByCondition = [
    { difficulty: 'Level 1', character: 87, nonChar: 94, direct: 69 },
    { difficulty: 'Level 2', character: 59, nonChar: 64, direct: 44 },
    { difficulty: 'Level 3', character: 52, nonChar: 50, direct: 56 },
    { difficulty: 'Level 4', character: 87, nonChar: 89, direct: 62 }
  ];

  const surveyData = [
    { metric: 'Engagement', character: 3.65, nonChar: 3.78, direct: 2.81 },
    { metric: 'Helpfulness', character: 3.65, nonChar: 3.22, direct: 3.25 },
    { metric: 'Understanding', character: 3.74, nonChar: 3.78, direct: 3.38 },
    { metric: 'vs Other AI', character: 3.57, nonChar: 3.83, direct: 3.12 }
  ];

  const scoreDistData = [
    { range: '0-20%', character: 1, nonChar: 0, direct: 3 },
    { range: '21-40%', character: 4, nonChar: 1, direct: 4 },
    { range: '41-60%', character: 8, nonChar: 7, direct: 4 },
    { range: '61-80%', character: 4, nonChar: 8, direct: 3 },
    { range: '81-100%', character: 6, nonChar: 2, direct: 2 }
  ];

  const scatterData = [
    ...[[5.8, 20], [7.3, 100], [7.6, 100], [8.1, 80], [6.6, 60], [7.1, 40], [8.7, 60], [6.8, 100], [17.0, 100], [8.5, 60], [7.4, 80], [7.1, 60], [11.8, 40], [14.1, 60], [10.0, 60], [13.0, 100], [15.1, 40], [7.2, 80], [11.4, 80], [13.1, 60], [3.1, 40], [7.9, 60]].map(([d, s]) => ({ duration: d, score: s, condition: 'Character' })),
    ...[[10.8, 100], [10.1, 80], [11.6, 80], [9.8, 40], [16.1, 60], [7.8, 80], [9.7, 80], [4.1, 100], [8.2, 60], [5.6, 80], [10.8, 80], [6.6, 60], [8.0, 60], [9.3, 60], [7.4, 80], [4.3, 80], [6.6, 60], [6.7, 60], [8.1, 100]].map(([d, s]) => ({ duration: d, score: s, condition: 'Non-Char' })),
    ...[[16.8, 100], [16.4, 40], [19.2, 40], [17.2, 60], [18.4, 100], [17.2, 80], [17.7, 60], [15.6, 40], [16.1, 0], [20.1, 20], [19.4, 60], [17.3, 80], [17.4, 60], [18.4, 40], [16.5, 20], [17.9, 80]].map(([d, s]) => ({ duration: d, score: s, condition: 'Direct' }))
  ];

  const efficiencyData = [
    { name: 'Character', efficiency: 7.5 },
    { name: 'Non-Char', efficiency: 8.3 },
    { name: 'Direct', efficiency: 3.1 }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'performance', label: 'Quiz Performance' },
    { id: 'questions', label: 'Question Analysis' },
    { id: 'efficiency', label: 'Efficiency' },
    { id: 'survey', label: 'Survey Results' }
  ];

  const StatCard = ({ title, value, subtitle, color }) => (
    <div style={styles.card}>
      <p style={styles.cardLabel}>{title}</p>
      <p style={{ ...styles.cardValue, color }}>{value}</p>
      {subtitle && <p style={styles.cardSubtext}>{subtitle}</p>}
    </div>
  );

  const getDifficultyBadge = (level) => {
    const colors = {
      1: { bg: '#dcfce7', text: '#15803d' },
      2: { bg: '#fef9c3', text: '#a16207' },
      3: { bg: '#ffedd5', text: '#c2410c' },
      4: { bg: '#fee2e2', text: '#dc2626' }
    };
    return (
      <span style={{ ...styles.badge, background: colors[level].bg, color: colors[level].text }}>
        Level {level}
      </span>
    );
  };

  return (
    <div style={styles.container}>
      <div style={styles.maxWidth}>
        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.title}>Java Tutor Study Dashboard</h1>
          <p style={styles.subtitle}>ArrayList Session Analysis • 57 Completed Sessions</p>
        </div>

        {/* Summary Cards */}
        <div style={styles.cardGrid}>
          <StatCard title="Total Participants" value="67" subtitle="57 completed" color="#374151" />
          <StatCard title="Best Avg Score" value="72.2%" subtitle="Non-Character Scaffolded" color="#22c55e" />
          <StatCard title="Fastest Completion" value="8.7 min" subtitle="Non-Character Scaffolded" color="#6366f1" />
          <StatCard title="Highest Engagement" value="3.78" subtitle="Non-Character Scaffolded" color="#f97316" />
        </div>

        {/* Tabs */}
        <div style={styles.tabs}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                ...styles.tab,
                ...(activeTab === tab.id ? styles.tabActive : styles.tabInactive)
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <>
            <div style={styles.chartCard}>
              <h2 style={styles.chartTitle}>Key Metrics by Condition</h2>
              <div style={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={conditionData} layout="vertical" margin={{ left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis type="number" domain={[0, 100]} />
                    <YAxis dataKey="shortName" type="category" width={80} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="score" fill="#6366f1" name="Quiz Score (%)" radius={[0, 4, 4, 0]} />
                    <Bar dataKey="wouldUseAgain" fill="#22c55e" name="Would Use Again (%)" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div style={styles.twoCol}>
              <div style={styles.chartCard}>
                <h2 style={styles.chartTitle}>Session Duration</h2>
                <div style={{ height: 250 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={conditionData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="shortName" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`${value} min`, 'Duration']} />
                      <Bar dataKey="duration" radius={[4, 4, 0, 0]}>
                        {conditionData.map((entry, index) => (
                          <Cell key={index} fill={index === 0 ? COLORS.character : index === 1 ? COLORS.nonChar : COLORS.direct} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div style={styles.chartCard}>
                <h2 style={styles.chartTitle}>Average Messages per Session</h2>
                <div style={{ height: 250 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={conditionData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="shortName" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`${value} messages`, 'Avg Messages']} />
                      <Bar dataKey="messages" radius={[4, 4, 0, 0]}>
                        {conditionData.map((entry, index) => (
                          <Cell key={index} fill={index === 0 ? COLORS.character : index === 1 ? COLORS.nonChar : COLORS.direct} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div style={styles.gradientCard}>
              <h2 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px' }}>Key Findings</h2>
              <div style={styles.findingsGrid}>
                <div style={styles.findingBox}>
                  <h3 style={styles.findingTitle}>Scaffolded &gt; Direct</h3>
                  <p style={styles.findingText}>Both scaffolded conditions outperformed direct chat by 14-17 percentage points on quiz scores</p>
                </div>
                <div style={styles.findingBox}>
                  <h3 style={styles.findingTitle}>Efficiency Matters</h3>
                  <p style={styles.findingText}>Scaffolded sessions achieved better results in half the time (8-9 min vs 17.6 min)</p>
                </div>
                <div style={styles.findingBox}>
                  <h3 style={styles.findingTitle}>Higher Engagement</h3>
                  <p style={styles.findingText}>Scaffolded conditions showed significantly higher user engagement scores (3.65-3.78 vs 2.81)</p>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Performance Tab */}
        {activeTab === 'performance' && (
          <>
            <div style={styles.chartCard}>
              <h2 style={styles.chartTitle}>Quiz Score Distribution by Condition</h2>
              <div style={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={scoreDistData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="range" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="character" fill={COLORS.character} name="Character Scaffolded" />
                    <Bar dataKey="nonChar" fill={COLORS.nonChar} name="Non-Character Scaffolded" />
                    <Bar dataKey="direct" fill={COLORS.direct} name="Direct Chat" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div style={styles.chartCard}>
              <h2 style={styles.chartTitle}>Score vs Duration (Individual Sessions)</h2>
              <div style={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis type="number" dataKey="duration" name="Duration" unit=" min" domain={[0, 22]} />
                    <YAxis type="number" dataKey="score" name="Score" unit="%" domain={[0, 100]} />
                    <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                    <Legend />
                    <Scatter name="Character Scaffolded" data={scatterData.filter(d => d.condition === 'Character')} fill={COLORS.character} />
                    <Scatter name="Non-Char Scaffolded" data={scatterData.filter(d => d.condition === 'Non-Char')} fill={COLORS.nonChar} />
                    <Scatter name="Direct Chat" data={scatterData.filter(d => d.condition === 'Direct')} fill={COLORS.direct} />
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
              <p style={{ fontSize: '13px', color: '#6b7280', textAlign: 'center', marginTop: '8px' }}>
                Direct chat sessions cluster around 16-20 minutes regardless of score; scaffolded sessions achieve similar or better scores in less time
              </p>
            </div>

            <div style={styles.threeCol}>
              {conditionData.map((cond, i) => (
                <div key={cond.shortName} style={styles.chartCard}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                    <div style={{ width: 12, height: 12, borderRadius: '50%', background: i === 0 ? COLORS.character : i === 1 ? COLORS.nonChar : COLORS.direct }}></div>
                    <h3 style={{ fontWeight: '600', color: '#1f2937' }}>{cond.shortName}</h3>
                    <span style={{ fontSize: '12px', color: '#9ca3af', marginLeft: 'auto' }}>n={cond.n}</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '14px', color: '#6b7280' }}>Mean Score</span>
                      <span style={{ fontWeight: '600' }}>{cond.score}%</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '14px', color: '#6b7280' }}>Std Dev</span>
                      <span style={{ fontWeight: '600' }}>±{cond.scoreSD}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '14px', color: '#6b7280' }}>Duration</span>
                      <span style={{ fontWeight: '600' }}>{cond.duration} min</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Questions Tab */}
        {activeTab === 'questions' && (
          <>
            <div style={styles.chartCard}>
              <h2 style={styles.chartTitle}>Performance by Question</h2>
              <div style={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={questionData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="question" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip formatter={(value) => [`${value}%`, 'Correct']} />
                    <Legend />
                    <Bar dataKey="character" fill={COLORS.character} name="Character Scaffolded" />
                    <Bar dataKey="nonChar" fill={COLORS.nonChar} name="Non-Character Scaffolded" />
                    <Bar dataKey="direct" fill={COLORS.direct} name="Direct Chat" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div style={styles.chartCard}>
              <h2 style={styles.chartTitle}>Question Details</h2>
              <div style={{ overflowX: 'auto' }}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>Question</th>
                      <th style={{ ...styles.th, textAlign: 'center' }}>Difficulty</th>
                      <th style={{ ...styles.th, textAlign: 'center' }}>Overall</th>
                      <th style={{ ...styles.th, textAlign: 'center', color: COLORS.character }}>Character</th>
                      <th style={{ ...styles.th, textAlign: 'center', color: COLORS.nonChar }}>Non-Char</th>
                      <th style={{ ...styles.th, textAlign: 'center', color: COLORS.direct }}>Direct</th>
                    </tr>
                  </thead>
                  <tbody>
                    {questionData.map((q, i) => (
                      <tr key={q.question} style={{ background: i % 2 === 0 ? '#f9fafb' : 'white' }}>
                        <td style={{ ...styles.td, fontWeight: '500' }}>{q.question}</td>
                        <td style={{ ...styles.td, textAlign: 'center' }}>{getDifficultyBadge(q.difficulty)}</td>
                        <td style={{ ...styles.td, textAlign: 'center', fontWeight: '600' }}>{q.overall}%</td>
                        <td style={{ ...styles.td, textAlign: 'center' }}>{q.character}%</td>
                        <td style={{ ...styles.td, textAlign: 'center' }}>{q.nonChar}%</td>
                        <td style={{ ...styles.td, textAlign: 'center' }}>{q.direct}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div style={styles.chartCard}>
              <h2 style={styles.chartTitle}>Performance by Difficulty Level</h2>
              <div style={{ height: 280 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={difficultyByCondition}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="difficulty" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip formatter={(value) => [`${value}%`, 'Correct']} />
                    <Legend />
                    <Line type="monotone" dataKey="character" stroke={COLORS.character} strokeWidth={2} name="Character Scaffolded" dot={{ r: 6 }} />
                    <Line type="monotone" dataKey="nonChar" stroke={COLORS.nonChar} strokeWidth={2} name="Non-Character Scaffolded" dot={{ r: 6 }} />
                    <Line type="monotone" dataKey="direct" stroke={COLORS.direct} strokeWidth={2} name="Direct Chat" dot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <p style={{ fontSize: '13px', color: '#6b7280', textAlign: 'center', marginTop: '8px' }}>
                Note: Q4 (Level 2) had unusually low performance across all conditions, suggesting potential question issues
              </p>
            </div>
          </>
        )}

        {/* Efficiency Tab */}
        {activeTab === 'efficiency' && (
          <>
            <div style={styles.chartCard}>
              <h2 style={styles.chartTitle}>Learning Efficiency (Score ÷ Time)</h2>
              <div style={{ height: 280 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={efficiencyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`${value} pts/min`, 'Efficiency']} />
                    <Bar dataKey="efficiency" radius={[4, 4, 0, 0]}>
                      <Cell fill={COLORS.character} />
                      <Cell fill={COLORS.nonChar} />
                      <Cell fill={COLORS.direct} />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p style={{ fontSize: '13px', color: '#6b7280', textAlign: 'center', marginTop: '8px' }}>
                Non-Character Scaffolded is 2.7x more efficient than Direct Chat
              </p>
            </div>

            <div style={styles.twoCol}>
              <div style={styles.chartCard}>
                <h2 style={styles.chartTitle}>Time Investment</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {conditionData.map((cond, i) => (
                    <div key={cond.shortName}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                        <span style={{ fontSize: '14px', fontWeight: '500', color: '#4b5563' }}>{cond.shortName}</span>
                        <span style={{ fontSize: '14px', fontWeight: '600' }}>{cond.duration} min</span>
                      </div>
                      <div style={styles.progressBar}>
                        <div style={{
                          ...styles.progressFill,
                          width: `${(cond.duration / 20) * 100}%`,
                          background: i === 0 ? COLORS.character : i === 1 ? COLORS.nonChar : COLORS.direct
                        }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={styles.chartCard}>
                <h2 style={styles.chartTitle}>Message Volume</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {conditionData.map((cond, i) => (
                    <div key={cond.shortName}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                        <span style={{ fontSize: '14px', fontWeight: '500', color: '#4b5563' }}>{cond.shortName}</span>
                        <span style={{ fontSize: '14px', fontWeight: '600' }}>{cond.messages} msgs</span>
                      </div>
                      <div style={styles.progressBar}>
                        <div style={{
                          ...styles.progressFill,
                          width: `${(cond.messages / 35) * 100}%`,
                          background: i === 0 ? COLORS.character : i === 1 ? COLORS.nonChar : COLORS.direct
                        }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={styles.gradientCardGreen}>
              <h2 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px' }}>Return on Time Investment</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', textAlign: 'center' }}>
                <div>
                  <p style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '8px' }}>2x</p>
                  <p style={{ fontSize: '13px', opacity: 0.8 }}>Faster with scaffolding</p>
                </div>
                <div>
                  <p style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '8px' }}>+17%</p>
                  <p style={{ fontSize: '13px', opacity: 0.8 }}>Higher scores</p>
                </div>
                <div>
                  <p style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '8px' }}>37%</p>
                  <p style={{ fontSize: '13px', opacity: 0.8 }}>Fewer messages needed</p>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Survey Tab */}
        {activeTab === 'survey' && (
          <>
            <div style={styles.chartCard}>
              <h2 style={styles.chartTitle}>User Satisfaction Radar</h2>
              <div style={{ height: 320 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={surveyData}>
                    <PolarGrid stroke="#e5e7eb" />
                    <PolarAngleAxis dataKey="metric" tick={{ fontSize: 12 }} />
                    <PolarRadiusAxis domain={[0, 5]} tick={{ fontSize: 10 }} />
                    <Radar name="Character Scaffolded" dataKey="character" stroke={COLORS.character} fill={COLORS.character} fillOpacity={0.3} />
                    <Radar name="Non-Character Scaffolded" dataKey="nonChar" stroke={COLORS.nonChar} fill={COLORS.nonChar} fillOpacity={0.3} />
                    <Radar name="Direct Chat" dataKey="direct" stroke={COLORS.direct} fill={COLORS.direct} fillOpacity={0.3} />
                    <Legend />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div style={styles.chartCard}>
              <h2 style={styles.chartTitle}>Survey Responses (1-5 Scale)</h2>
              <div style={{ height: 280 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={surveyData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis type="number" domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} allowDataOverflow />
                    <YAxis dataKey="metric" type="category" width={120} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="character" fill={COLORS.character} name="Character Scaffolded" />
                    <Bar dataKey="nonChar" fill={COLORS.nonChar} name="Non-Character Scaffolded" />
                    <Bar dataKey="direct" fill={COLORS.direct} name="Direct Chat" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div style={styles.chartCard}>
              <h2 style={styles.chartTitle}>Would Use Again</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
                {conditionData.map((cond, i) => (
                  <div key={cond.shortName} style={styles.circleContainer}>
                    <div style={{ position: 'relative', width: 120, height: 120 }}>
                      <svg width="120" height="120" style={{ transform: 'rotate(-90deg)' }}>
                        <circle cx="60" cy="60" r="50" stroke="#e5e7eb" strokeWidth="10" fill="none" />
                        <circle
                          cx="60" cy="60" r="50"
                          stroke={i === 0 ? COLORS.character : i === 1 ? COLORS.nonChar : COLORS.direct}
                          strokeWidth="10"
                          fill="none"
                          strokeDasharray={`${cond.wouldUseAgain * 3.14} 314`}
                          strokeLinecap="round"
                        />
                      </svg>
                      <span style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: '24px', fontWeight: 'bold' }}>
                        {cond.wouldUseAgain}%
                      </span>
                    </div>
                    <p style={{ marginTop: '8px', fontWeight: '500', color: '#374151' }}>{cond.shortName}</p>
                    <p style={{ fontSize: '12px', color: '#9ca3af' }}>n={cond.n}</p>
                  </div>
                ))}
              </div>
            </div>

            <div style={styles.gradientCardOrange}>
              <h2 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px' }}>Engagement Gap</h2>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '32px' }}>
                <div style={{ textAlign: 'center' }}>
                  <p style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '4px' }}>3.72</p>
                  <p style={{ fontSize: '13px', opacity: 0.8 }}>Scaffolded Avg</p>
                </div>
                <div style={{ fontSize: '32px' }}>vs</div>
                <div style={{ textAlign: 'center' }}>
                  <p style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '4px' }}>2.81</p>
                  <p style={{ fontSize: '13px', opacity: 0.8 }}>Direct Chat</p>
                </div>
              </div>
              <p style={{ textAlign: 'center', marginTop: '16px', opacity: 0.8 }}>
                Scaffolded conditions show 32% higher engagement ratings
              </p>
            </div>
          </>
        )}

        {/* Footer */}
        <div style={styles.footer}>
          <p>Java Tutor Study • ArrayList Session Data Analysis</p>
          <p>57 completed sessions across 3 experimental conditions</p>
        </div>
      </div>
    </div>
  );
};

export default JavaTutorDashboard;