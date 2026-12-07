import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Github, Linkedin, Mail, ArrowUpRight, ArrowDown, Menu, X, Code2,
  Database, Layers3, Sparkles, MapPin, GraduationCap, Terminal,
  ArrowRight, Download, Sun, Moon, Clock3, Gamepad2, Play, RotateCcw,
  Trophy, Zap, MousePointer2, LayoutGrid, List
} from 'lucide-react';
import './style.css';

const projects = [
  {
    num: '08', title: 'AI Examination Monitoring System', previewTitle: 'AI Exam Monitor', type: 'AI / COLLEGE PROJECT',
    description: 'A college team project exploring AI-based examination monitoring to support academic integrity.',
    tags: ['AI Detection', 'Database Management', 'Team Leadership'],
    icon: '◎', tone: 'teal',
    details: 'My role: database management and team leadership. Our team won first prize at the college project expo.'
  },
  {
    num: '01', title: 'SEO Rank Tracker', type: 'FULL-STACK / AI',
    description: 'A full-stack SEO platform for automated website audits and Google keyword rank tracking, turning website data into practical recommendations.',
    tags: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Gemini AI'],
    icon: '◎', tone: 'purple',
    details: 'Playwright + Browserbase scraping · JWT authentication · Daily rank updates with Node-Cron',
    links: [['Live demo', 'https://seo-rank-eight.vercel.app'], ['Backend API', 'https://seo-rank-server-mocha.vercel.app'], ['Source code', 'https://github.com/YashasHK-06/SEO-Rank']]
  },
  {
    num: '02', title: 'AI Fitness Tracker', type: 'AI / WEB APP',
    description: 'A responsive fitness companion for monitoring workouts and daily metrics, with AI-powered insights and personalized recommendations.',
    tags: ['React', 'Tailwind CSS', 'Firebase', 'Gemini AI'],
    icon: '↗', tone: 'blue',
    details: 'Firebase data management · Intelligent fitness insights · Vercel deployment'
  },
  {
    num: '03', title: 'MoodFlix', type: 'FRONTEND / API',
    description: 'A responsive movie discovery platform with fast search, dynamic trending movies, and a polished browsing experience.',
    tags: ['React', 'Vite', 'Tailwind CSS', 'OMDb API', 'Appwrite'],
    icon: '▷', tone: 'pink',
    details: 'Debounced search · Search popularity tracking · Async loading and error states',
    links: [['Live demo', 'https://mood-flix-6wkp.vercel.app'], ['Source code', 'https://github.com/YashasHK-06/MoodFlix']]
  },
  {
    num: '04', title: 'React Chatbot', type: 'FULL-STACK',
    description: 'An interactive rule-based chatbot with a conversational interface, keyboard interactions, and useful utility-based responses.',
    tags: ['React', 'JavaScript', 'Node.js', 'Express.js'],
    icon: '⌘', tone: 'teal',
    details: 'Dynamic messages · Auto-scrolling · Date, time, dice rolls and coin tosses',
    links: [['Live demo', 'https://chat-bot-indol-six.vercel.app'], ['Source code', 'https://github.com/YashasHK-06/ChatBot-ReactJS']]
  },
  {
    num: '05', title: 'QueueFlow', type: 'FULL-STACK',
    description: 'A queue management system for creating queues, managing tokens, and tracking service activity through a dashboard.',
    tags: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB', 'Recharts'],
    icon: '≡', tone: 'blue',
    details: 'JWT authentication · Token reordering and service management · Queue analytics',
    links: [['Live demo', 'https://queue-management-frontend-eight.vercel.app'], ['Backend API', 'https://queue-management-backend-delta.vercel.app'], ['Source code', 'https://github.com/YashasHK-06/QueueManagement']]
  },
  {
    num: '06', title: 'Endloops', type: 'FRONTEND / UI',
    description: 'A responsive single-page website built for an internship assignment, presenting property management solutions and tools.',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    icon: '∞', tone: 'purple',
    details: 'Responsive layouts · Animated sections · Client-side contact form validation',
    links: [['Live demo', 'https://endloops-one.vercel.app'], ['Source code', 'https://github.com/YashasHK-06/Endloops']]
  },
  {
    num: '07', title: 'Pokémon Card Generator', type: 'FRONTEND',
    description: 'A browser-based project that generates Pokémon cards on demand.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    icon: '◉', tone: 'pink',
    details: 'Interactive card generation',
    links: [['Live demo', 'https://pokemon-card-generation.vercel.app'], ['Source code', 'https://github.com/YashasHK-06/Pokemon-card-generation']]
  }
];

const groups = [
  { title: 'Languages', icon: Code2, items: ['Java', 'Python', 'C', 'C#', 'JavaScript', 'HTML5', 'CSS3'] },
  { title: 'Frontend', icon: Layers3, items: ['React', 'Vite', 'jQuery', 'Tailwind CSS', 'TypeScript'] },
  { title: 'Backend & Data', icon: Database, items: ['Node.js', 'Express', 'REST APIs', 'MongoDB', 'Supabase', 'MySQL', 'Firebase'] },
  { title: 'Tools & Platforms', icon: Terminal, items: ['Git', 'GitHub', 'VS Code', 'Figma', 'Vercel', 'WordPress', 'Godot'] }
];

function useBengaluruClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  return {
    time: new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }).format(now),
    date: new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' }).format(now)
  };
}

function CustomCursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let x = -100, y = -100, rx = -100, ry = -100, frame;
    const move = e => { x = e.clientX; y = e.clientY; };
    const animate = () => {
      rx += (x - rx) * .18; ry += (y - ry) * .18;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px,${y}px,0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      frame = requestAnimationFrame(animate);
    };
    const over = e => { if (e.target.closest('a,button,[role="button"]')) document.body.classList.add('cursor-hover'); };
    const out = e => { if (e.target.closest('a,button,[role="button"]')) document.body.classList.remove('cursor-hover'); };
    window.addEventListener('mousemove', move);
    document.addEventListener('mouseover', over);
    document.addEventListener('mouseout', out);
    animate();
    return () => { cancelAnimationFrame(frame); window.removeEventListener('mousemove', move); document.removeEventListener('mouseover', over); document.removeEventListener('mouseout', out); document.body.classList.remove('cursor-hover'); };
  }, []);
  return <><div className="cursor-dot" ref={dot}/><div className="cursor-ring" ref={ring}/></>;
}

function PongGame() {
  const [running, setRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [playerY, setPlayerY] = useState(105);
  const [ball, setBall] = useState({ x: 145, y: 130, vx: 3, vy: 2 });
  const area = useRef(null);
  const paddleRef = useRef(playerY);
  useEffect(() => { paddleRef.current = playerY; }, [playerY]);
  useEffect(() => {
    if (!running) return;
    let raf, b = { ...ball }, enemy = 100, points = score;
    const tick = () => {
      const w = area.current?.clientWidth || 320, h = 220;
      b.x += b.vx; b.y += b.vy;
      if (b.y < 8 || b.y > h - 8) b.vy *= -1;
      enemy += ((b.y - 32) - enemy) * .045;
      if (b.x < 26 && b.y > paddleRef.current && b.y < paddleRef.current + 70) b.vx = Math.abs(b.vx) * 1.04;
      if (b.x > w - 26 && b.y > enemy && b.y < enemy + 70) b.vx = -Math.abs(b.vx);
      if (b.x < 0) { points = 0; setScore(0); b = { x: w / 2, y: h / 2, vx: 3, vy: 2 }; }
      if (b.x > w) { points += 1; setScore(points); b = { x: w / 2, y: h / 2, vx: -3, vy: 2 }; }
      setBall({ ...b }); raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running]);
  const move = e => {
    const rect = area.current?.getBoundingClientRect();
    if (!rect) return;
    setPlayerY(Math.max(0, Math.min(150, e.clientY - rect.top - 35)));
  };
  return <div className="game-card">
    <div className="game-top"><span className="game-index">01 / ARCADE</span><span className="game-score">SCORE {score}</span></div>
    <h3>Neon Pong</h3><p>Keep the rally alive. Move your pointer over the arena to control the left paddle.</p>
    <div className="pong-arena" ref={area} onMouseMove={move} onTouchMove={e => { const t = e.touches[0]; if (t) move({ clientY: t.clientY }); }}>
      <div className="pong-centerline"/><div className="pong-paddle player" style={{ top: playerY }}/><div className="pong-paddle cpu" style={{ top: Math.max(0, Math.min(150, ball.y - 32)) }}/><div className="pong-ball" style={{ left: ball.x, top: ball.y }}/>
      {!running && <button className="game-overlay" onClick={() => { setBall({ x: 145, y: 110, vx: 3, vy: 2 }); setRunning(true); }}><Play size={16}/> START GAME</button>}
    </div>
    <div className="game-actions"><button onClick={() => { setRunning(false); setScore(0); setBall({ x: 145, y: 110, vx: 3, vy: 2 }); setPlayerY(75); }}><RotateCcw size={14}/> RESET</button><span>Mouse / touch control</span></div>
  </div>;
}

function BreakerGame() {
  const [active, setActive] = useState(false);
  const [score, setScore] = useState(0);
  const [paddle, setPaddle] = useState(42);
  const [ball, setBall] = useState({ x: 50, y: 55, vx: 1.1, vy: 1.2 });
  const [bricks, setBricks] = useState(Array.from({ length: 15 }, (_, i) => i));
  const ref = useRef(null);
  const paddleRef = useRef(paddle);
  useEffect(() => { paddleRef.current = paddle; }, [paddle]);
  useEffect(() => {
    if (!active) return;
    let raf, b = { ...ball }, remaining = [...bricks], pts = score;
    const tick = () => {
      const w = ref.current?.clientWidth || 320;
      b.x += b.vx; b.y += b.vy;
      if (b.x < 2 || b.x > 98) b.vx *= -1;
      if (b.y < 3) b.vy = Math.abs(b.vy);
      if (b.y > 88 && b.x * w / 100 > paddleRef.current - 8 && b.x * w / 100 < paddleRef.current + 55) b.vy = -Math.abs(b.vy);
      if (b.y < 33 && remaining.length) {
        const col = Math.floor(b.x / 20), row = Math.floor((b.y - 8) / 8), idx = row * 5 + col;
        if (remaining.includes(idx)) { remaining = remaining.filter(n => n !== idx); pts += 10; setScore(pts); b.vy *= -1; setBricks(remaining); }
      }
      if (b.y > 100 || remaining.length === 0) { setActive(false); return; }
      setBall({ ...b }); raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active]);
  const start = () => { setScore(0); setBricks(Array.from({ length: 15 }, (_, i) => i)); setBall({ x: 50, y: 55, vx: 1.1, vy: 1.2 }); setActive(true); };
  return <div className="game-card">
    <div className="game-top"><span className="game-index">02 / ARCADE</span><span className="game-score">SCORE {score}</span></div>
    <h3>Neon Breaker</h3><p>Break the glowing blocks. Move the paddle with your pointer and clear the board.</p>
    <div className="breaker-arena" ref={ref} onMouseMove={e => { const r = ref.current.getBoundingClientRect(); setPaddle(Math.max(0, Math.min(80, (e.clientX - r.left) / r.width * 100 - 25))); }} onTouchMove={e => { const r = ref.current.getBoundingClientRect(); setPaddle(Math.max(0, Math.min(80, (e.touches[0].clientX - r.left) / r.width * 100 - 25))); }}>
      {bricks.map(i => <span key={i} className="brick" style={{ left: `${(i % 5) * 20 + 2}%`, top: `${Math.floor(i / 5) * 10 + 5}%` }}/>)}
      <span className="breaker-ball" style={{ left: `${ball.x}%`, top: `${ball.y}%` }}/><span className="breaker-paddle" style={{ left: `${paddle}%` }}/>
      {!active && <button className="game-overlay" onClick={start}><Play size={16}/> {bricks.length === 0 ? 'PLAY AGAIN' : 'START GAME'}</button>}
    </div>
    <div className="game-actions"><button onClick={start}><RotateCcw size={14}/> RESTART</button><span>Mouse / touch control</span></div>
  </div>;
}

function TrafficGame() {
  const [playing, setPlaying] = useState(false);
  const [lane, setLane] = useState(1);
  const [obstacle, setObstacle] = useState({ lane: 0, y: -20 });
  const [score, setScore] = useState(0);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setObstacle(o => {
        const y = o.y + 7;
        if (y > 100) { setScore(s => s + 1); return { lane: Math.floor(Math.random() * 3), y: -18 }; }
        return { ...o, y };
      });
    }, 120);
    return () => clearInterval(timer);
  }, [playing, lane]);
  useEffect(() => {
    const key = e => {
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') setLane(v => Math.max(0, v - 1));
      if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') setLane(v => Math.min(2, v + 1));
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);
  useEffect(() => { if (playing && obstacle.y > 77 && obstacle.y < 98 && obstacle.lane === lane) setPlaying(false); }, [obstacle, playing, lane]);
  const start = () => { setScore(0); setLane(1); setObstacle({ lane: Math.floor(Math.random() * 3), y: -18 }); setPlaying(true); };
  return <div className="game-card">
    <div className="game-top"><span className="game-index">03 / ARCADE</span><span className="game-score">DISTANCE {score}</span></div>
    <h3>2D Traffic Racer</h3><p>Dodge the traffic and survive as long as you can. Use the arrow keys or buttons.</p>
    <div className="traffic-arena">
      <div className="road-lines"/>
      <span className="traffic-car enemy" style={{ left: `${obstacle.lane * 33.33 + 8}%`, top: `${obstacle.y}%` }}/>
      <span className="traffic-car player-car" style={{ left: `${lane * 33.33 + 8}%` , top: '78%' }}/>
      {!playing && <button className="game-overlay" onClick={start}><Play size={16}/> {score ? `CRASHED · ${score} POINTS · RETRY` : 'START RACE'}</button>}
    </div>
    <div className="game-actions"><div className="traffic-controls"><button onClick={() => setLane(v => Math.max(0, v - 1))}>←</button><button onClick={() => setLane(v => Math.min(2, v + 1))}>→</button></div><span>← → / A D controls</span></div>
  </div>;
}

function ReactionGame() {
  const [state, setState] = useState('idle');
  const [start, setStart] = useState(0);
  const [result, setResult] = useState(null);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const begin = () => { setResult(null); setState('wait'); timer.current = setTimeout(() => { setStart(performance.now()); setState('go'); }, 1000 + Math.random() * 2500); };
  const hit = () => {
    if (state === 'wait') { clearTimeout(timer.current); setState('early'); }
    else if (state === 'go') { setResult(Math.round(performance.now() - start)); setState('done'); }
  };
  return <div className="game-card reaction-card">
    <div className="game-top"><span className="game-index">04 / ARCADE</span><span className="game-score">REFLEX TEST</span></div>
    <h3>Reaction Sprint</h3><p>Wait for the signal to turn green, then click as fast as you can.</p>
    <button className={`reaction-zone ${state}`} onClick={state === 'idle' || state === 'done' || state === 'early' ? begin : hit}>
      {state === 'idle' && 'START TEST'}{state === 'wait' && 'WAIT FOR GREEN…'}{state === 'go' && 'CLICK NOW!'}{state === 'early' && 'TOO SOON — TRY AGAIN'}{state === 'done' && `${result} MS · TRY AGAIN`}
    </button>
    <div className="game-actions"><span>Quick reflexes. One click.</span><Trophy size={15}/></div>
  </div>;
}

function Games() {
  return <section className="section games" id="arcade">
    <div className="section-heading"><span className="section-number">05 / TAKE A BREAK</span><h2>Developer <span className="gradient-text">arcade.</span></h2><p>Four tiny games. Built into the portfolio. Go on, take a break.</p></div>
    <div className="games-grid"><PongGame/><BreakerGame/><TrafficGame/><ReactionGame/></div>
  </section>;
}


const activitySnapshot = {"github":{"days":{"2025-12-07":{"count":0,"level":0},"2025-12-14":{"count":0,"level":0},"2025-12-21":{"count":0,"level":0},"2025-12-28":{"count":0,"level":0},"2026-01-04":{"count":0,"level":0},"2026-01-11":{"count":0,"level":0},"2026-01-18":{"count":0,"level":0},"2026-01-25":{"count":0,"level":0},"2026-02-01":{"count":0,"level":0},"2026-02-08":{"count":0,"level":0},"2026-02-15":{"count":0,"level":0},"2026-02-22":{"count":0,"level":0},"2026-03-01":{"count":0,"level":0},"2026-03-08":{"count":0,"level":0},"2026-03-15":{"count":0,"level":0},"2026-03-22":{"count":0,"level":0},"2026-03-29":{"count":0,"level":0},"2026-04-05":{"count":0,"level":0},"2026-04-12":{"count":0,"level":0},"2026-04-19":{"count":3,"level":2},"2026-04-26":{"count":4,"level":2},"2026-05-03":{"count":0,"level":0},"2026-05-10":{"count":0,"level":0},"2026-05-17":{"count":0,"level":0},"2026-05-24":{"count":0,"level":0},"2026-05-31":{"count":0,"level":0},"2026-06-07":{"count":0,"level":0},"2026-06-14":{"count":0,"level":0},"2026-06-21":{"count":0,"level":0},"2026-06-28":{"count":1,"level":1},"2026-07-05":{"count":3,"level":2},"2026-07-12":{"count":0,"level":0},"2026-07-19":{"count":0,"level":0},"2026-07-26":{"count":0,"level":0},"2026-08-02":{"count":3,"level":2},"2026-08-09":{"count":0,"level":0},"2026-08-16":{"count":2,"level":1},"2026-08-23":{"count":0,"level":0},"2026-08-30":{"count":0,"level":0},"2026-09-06":{"count":3,"level":2},"2026-09-13":{"count":1,"level":1},"2026-09-20":{"count":8,"level":3},"2026-09-27":{"count":4,"level":2},"2026-10-04":{"count":0,"level":0},"2026-10-11":{"count":0,"level":0},"2026-10-18":{"count":0,"level":0},"2026-10-25":{"count":0,"level":0},"2026-11-01":{"count":0,"level":0},"2026-11-08":{"count":1,"level":1},"2026-11-15":{"count":2,"level":1},"2026-11-22":{"count":0,"level":0},"2026-11-29":{"count":0,"level":0},"2026-12-06":{"count":0,"level":0},"2025-12-08":{"count":2,"level":1},"2025-12-15":{"count":0,"level":0},"2025-12-22":{"count":0,"level":0},"2025-12-29":{"count":0,"level":0},"2026-01-05":{"count":0,"level":0},"2026-01-12":{"count":0,"level":0},"2026-01-19":{"count":0,"level":0},"2026-01-26":{"count":0,"level":0},"2026-02-02":{"count":0,"level":0},"2026-02-09":{"count":0,"level":0},"2026-02-16":{"count":0,"level":0},"2026-02-23":{"count":2,"level":1},"2026-03-02":{"count":0,"level":0},"2026-03-09":{"count":6,"level":3},"2026-03-16":{"count":4,"level":2},"2026-03-23":{"count":0,"level":0},"2026-03-30":{"count":0,"level":0},"2026-04-06":{"count":0,"level":0},"2026-04-13":{"count":0,"level":0},"2026-04-20":{"count":38,"level":4},"2026-04-27":{"count":0,"level":0},"2026-05-04":{"count":0,"level":0},"2026-05-11":{"count":0,"level":0},"2026-05-18":{"count":0,"level":0},"2026-05-25":{"count":0,"level":0},"2026-06-01":{"count":0,"level":0},"2026-06-08":{"count":0,"level":0},"2026-06-15":{"count":2,"level":1},"2026-06-22":{"count":0,"level":0},"2026-06-29":{"count":0,"level":0},"2026-07-06":{"count":0,"level":0},"2026-07-13":{"count":0,"level":0},"2026-07-20":{"count":0,"level":0},"2026-07-27":{"count":0,"level":0},"2026-08-03":{"count":0,"level":0},"2026-08-10":{"count":0,"level":0},"2026-08-17":{"count":5,"level":2},"2026-08-24":{"count":5,"level":2},"2026-08-31":{"count":0,"level":0},"2026-09-07":{"count":1,"level":1},"2026-09-14":{"count":0,"level":0},"2026-09-21":{"count":5,"level":2},"2026-09-28":{"count":9,"level":4},"2026-10-05":{"count":0,"level":0},"2026-10-12":{"count":0,"level":0},"2026-10-19":{"count":0,"level":0},"2026-10-26":{"count":0,"level":0},"2026-11-02":{"count":0,"level":0},"2026-11-09":{"count":3,"level":2},"2026-11-16":{"count":0,"level":0},"2026-11-23":{"count":0,"level":0},"2026-11-30":{"count":0,"level":0},"2025-12-09":{"count":6,"level":3},"2025-12-16":{"count":0,"level":0},"2025-12-23":{"count":0,"level":0},"2025-12-30":{"count":0,"level":0},"2026-01-06":{"count":0,"level":0},"2026-01-13":{"count":0,"level":0},"2026-01-20":{"count":0,"level":0},"2026-01-27":{"count":0,"level":0},"2026-02-03":{"count":0,"level":0},"2026-02-10":{"count":0,"level":0},"2026-02-17":{"count":0,"level":0},"2026-02-24":{"count":0,"level":0},"2026-03-03":{"count":0,"level":0},"2026-03-10":{"count":0,"level":0},"2026-03-17":{"count":0,"level":0},"2026-03-24":{"count":0,"level":0},"2026-03-31":{"count":0,"level":0},"2026-04-07":{"count":0,"level":0},"2026-04-14":{"count":0,"level":0},"2026-04-21":{"count":0,"level":0},"2026-04-28":{"count":4,"level":2},"2026-05-05":{"count":0,"level":0},"2026-05-12":{"count":0,"level":0},"2026-05-19":{"count":0,"level":0},"2026-05-26":{"count":0,"level":0},"2026-06-02":{"count":0,"level":0},"2026-06-09":{"count":0,"level":0},"2026-06-16":{"count":0,"level":0},"2026-06-23":{"count":0,"level":0},"2026-06-30":{"count":0,"level":0},"2026-07-07":{"count":0,"level":0},"2026-07-14":{"count":0,"level":0},"2026-07-21":{"count":0,"level":0},"2026-07-28":{"count":0,"level":0},"2026-08-04":{"count":0,"level":0},"2026-08-11":{"count":3,"level":2},"2026-08-18":{"count":3,"level":2},"2026-08-25":{"count":0,"level":0},"2026-09-01":{"count":0,"level":0},"2026-09-08":{"count":0,"level":0},"2026-09-15":{"count":2,"level":1},"2026-09-22":{"count":4,"level":2},"2026-09-29":{"count":7,"level":3},"2026-10-06":{"count":0,"level":0},"2026-10-13":{"count":0,"level":0},"2026-10-20":{"count":0,"level":0},"2026-10-27":{"count":0,"level":0},"2026-11-03":{"count":0,"level":0},"2026-11-10":{"count":3,"level":2},"2026-11-17":{"count":0,"level":0},"2026-11-24":{"count":0,"level":0},"2026-12-01":{"count":0,"level":0},"2025-12-10":{"count":0,"level":0},"2025-12-17":{"count":0,"level":0},"2025-12-24":{"count":0,"level":0},"2025-12-31":{"count":0,"level":0},"2026-01-07":{"count":0,"level":0},"2026-01-14":{"count":0,"level":0},"2026-01-21":{"count":0,"level":0},"2026-01-28":{"count":0,"level":0},"2026-02-04":{"count":0,"level":0},"2026-02-11":{"count":0,"level":0},"2026-02-18":{"count":0,"level":0},"2026-02-25":{"count":0,"level":0},"2026-03-04":{"count":0,"level":0},"2026-03-11":{"count":0,"level":0},"2026-03-18":{"count":0,"level":0},"2026-03-25":{"count":0,"level":0},"2026-04-01":{"count":0,"level":0},"2026-04-08":{"count":0,"level":0},"2026-04-15":{"count":12,"level":4},"2026-04-22":{"count":0,"level":0},"2026-04-29":{"count":0,"level":0},"2026-05-06":{"count":0,"level":0},"2026-05-13":{"count":3,"level":2},"2026-05-20":{"count":0,"level":0},"2026-05-27":{"count":0,"level":0},"2026-06-03":{"count":0,"level":0},"2026-06-10":{"count":0,"level":0},"2026-06-17":{"count":0,"level":0},"2026-06-24":{"count":0,"level":0},"2026-07-01":{"count":0,"level":0},"2026-07-08":{"count":2,"level":1},"2026-07-15":{"count":0,"level":0},"2026-07-22":{"count":0,"level":0},"2026-07-29":{"count":0,"level":0},"2026-08-05":{"count":0,"level":0},"2026-08-12":{"count":0,"level":0},"2026-08-19":{"count":0,"level":0},"2026-08-26":{"count":3,"level":2},"2026-09-02":{"count":2,"level":1},"2026-09-09":{"count":3,"level":2},"2026-09-16":{"count":0,"level":0},"2026-09-23":{"count":5,"level":2},"2026-09-30":{"count":3,"level":2},"2026-10-07":{"count":0,"level":0},"2026-10-14":{"count":0,"level":0},"2026-10-21":{"count":0,"level":0},"2026-10-28":{"count":0,"level":0},"2026-11-04":{"count":0,"level":0},"2026-11-11":{"count":1,"level":1},"2026-11-18":{"count":0,"level":0},"2026-11-25":{"count":0,"level":0},"2026-12-02":{"count":0,"level":0},"2025-12-11":{"count":0,"level":0},"2025-12-18":{"count":0,"level":0},"2025-12-25":{"count":0,"level":0},"2026-01-01":{"count":0,"level":0},"2026-01-08":{"count":0,"level":0},"2026-01-15":{"count":0,"level":0},"2026-01-22":{"count":0,"level":0},"2026-01-29":{"count":0,"level":0},"2026-02-05":{"count":0,"level":0},"2026-02-12":{"count":0,"level":0},"2026-02-19":{"count":0,"level":0},"2026-02-26":{"count":3,"level":2},"2026-03-05":{"count":2,"level":1},"2026-03-12":{"count":0,"level":0},"2026-03-19":{"count":0,"level":0},"2026-03-26":{"count":0,"level":0},"2026-04-02":{"count":0,"level":0},"2026-04-09":{"count":0,"level":0},"2026-04-16":{"count":8,"level":3},"2026-04-23":{"count":0,"level":0},"2026-04-30":{"count":0,"level":0},"2026-05-07":{"count":6,"level":3},"2026-05-14":{"count":0,"level":0},"2026-05-21":{"count":0,"level":0},"2026-05-28":{"count":0,"level":0},"2026-06-04":{"count":0,"level":0},"2026-06-11":{"count":0,"level":0},"2026-06-18":{"count":0,"level":0},"2026-06-25":{"count":4,"level":2},"2026-07-02":{"count":0,"level":0},"2026-07-09":{"count":0,"level":0},"2026-07-16":{"count":0,"level":0},"2026-07-23":{"count":0,"level":0},"2026-07-30":{"count":0,"level":0},"2026-08-06":{"count":0,"level":0},"2026-08-13":{"count":0,"level":0},"2026-08-20":{"count":0,"level":0},"2026-08-27":{"count":1,"level":1},"2026-09-03":{"count":0,"level":0},"2026-09-10":{"count":2,"level":1},"2026-09-17":{"count":6,"level":3},"2026-09-24":{"count":11,"level":4},"2026-10-01":{"count":3,"level":2},"2026-10-08":{"count":0,"level":0},"2026-10-15":{"count":0,"level":0},"2026-10-22":{"count":0,"level":0},"2026-10-29":{"count":0,"level":0},"2026-11-05":{"count":0,"level":0},"2026-11-12":{"count":0,"level":0},"2026-11-19":{"count":0,"level":0},"2026-11-26":{"count":0,"level":0},"2026-12-03":{"count":0,"level":0},"2025-12-12":{"count":0,"level":0},"2025-12-19":{"count":0,"level":0},"2025-12-26":{"count":0,"level":0},"2026-01-02":{"count":0,"level":0},"2026-01-09":{"count":0,"level":0},"2026-01-16":{"count":0,"level":0},"2026-01-23":{"count":0,"level":0},"2026-01-30":{"count":0,"level":0},"2026-02-06":{"count":0,"level":0},"2026-02-13":{"count":0,"level":0},"2026-02-20":{"count":0,"level":0},"2026-02-27":{"count":0,"level":0},"2026-03-06":{"count":0,"level":0},"2026-03-13":{"count":0,"level":0},"2026-03-20":{"count":0,"level":0},"2026-03-27":{"count":0,"level":0},"2026-04-03":{"count":0,"level":0},"2026-04-10":{"count":0,"level":0},"2026-04-17":{"count":13,"level":4},"2026-04-24":{"count":3,"level":2},"2026-05-01":{"count":0,"level":0},"2026-05-08":{"count":0,"level":0},"2026-05-15":{"count":0,"level":0},"2026-05-22":{"count":0,"level":0},"2026-05-29":{"count":0,"level":0},"2026-06-05":{"count":0,"level":0},"2026-06-12":{"count":0,"level":0},"2026-06-19":{"count":0,"level":0},"2026-06-26":{"count":0,"level":0},"2026-07-03":{"count":0,"level":0},"2026-07-10":{"count":2,"level":1},"2026-07-17":{"count":0,"level":0},"2026-07-24":{"count":5,"level":2},"2026-07-31":{"count":0,"level":0},"2026-08-07":{"count":3,"level":2},"2026-08-14":{"count":0,"level":0},"2026-08-21":{"count":0,"level":0},"2026-08-28":{"count":3,"level":2},"2026-09-04":{"count":0,"level":0},"2026-09-11":{"count":0,"level":0},"2026-09-18":{"count":1,"level":1},"2026-09-25":{"count":3,"level":2},"2026-10-02":{"count":0,"level":0},"2026-10-09":{"count":0,"level":0},"2026-10-16":{"count":0,"level":0},"2026-10-23":{"count":0,"level":0},"2026-10-30":{"count":0,"level":0},"2026-11-06":{"count":0,"level":0},"2026-11-13":{"count":2,"level":1},"2026-11-20":{"count":0,"level":0},"2026-11-27":{"count":0,"level":0},"2026-12-04":{"count":0,"level":0},"2025-12-13":{"count":0,"level":0},"2025-12-20":{"count":0,"level":0},"2025-12-27":{"count":0,"level":0},"2026-01-03":{"count":0,"level":0},"2026-01-10":{"count":0,"level":0},"2026-01-17":{"count":0,"level":0},"2026-01-24":{"count":0,"level":0},"2026-01-31":{"count":0,"level":0},"2026-02-07":{"count":0,"level":0},"2026-02-14":{"count":0,"level":0},"2026-02-21":{"count":0,"level":0},"2026-02-28":{"count":0,"level":0},"2026-03-07":{"count":0,"level":0},"2026-03-14":{"count":0,"level":0},"2026-03-21":{"count":0,"level":0},"2026-03-28":{"count":0,"level":0},"2026-04-04":{"count":0,"level":0},"2026-04-11":{"count":2,"level":1},"2026-04-18":{"count":0,"level":0},"2026-04-25":{"count":4,"level":2},"2026-05-02":{"count":0,"level":0},"2026-05-09":{"count":0,"level":0},"2026-05-16":{"count":0,"level":0},"2026-05-23":{"count":0,"level":0},"2026-05-30":{"count":0,"level":0},"2026-06-06":{"count":0,"level":0},"2026-06-13":{"count":0,"level":0},"2026-06-20":{"count":0,"level":0},"2026-06-27":{"count":0,"level":0},"2026-07-04":{"count":1,"level":1},"2026-07-11":{"count":0,"level":0},"2026-07-18":{"count":0,"level":0},"2026-07-25":{"count":0,"level":0},"2026-08-01":{"count":3,"level":2},"2026-08-08":{"count":0,"level":0},"2026-08-15":{"count":1,"level":1},"2026-08-22":{"count":0,"level":0},"2026-08-29":{"count":0,"level":0},"2026-09-05":{"count":0,"level":0},"2026-09-12":{"count":2,"level":1},"2026-09-19":{"count":0,"level":0},"2026-09-26":{"count":3,"level":2},"2026-10-03":{"count":0,"level":0},"2026-10-10":{"count":0,"level":0},"2026-10-17":{"count":0,"level":0},"2026-10-24":{"count":0,"level":0},"2026-10-31":{"count":0,"level":0},"2026-11-07":{"count":0,"level":0},"2026-11-14":{"count":1,"level":1},"2026-11-21":{"count":0,"level":0},"2026-11-28":{"count":0,"level":0},"2026-12-05":{"count":0,"level":0}},"from":"2025-12-07","to":"2026-12-06","updatedAt":"2026-12-06T23:19:55.385Z"},"leetcode":{"days":{"2026-07-17":{"count":9,"level":3},"2026-07-18":{"count":6,"level":3},"2026-07-19":{"count":5,"level":2},"2026-07-22":{"count":1,"level":1},"2026-07-24":{"count":3,"level":2},"2026-08-18":{"count":6,"level":3},"2026-08-22":{"count":2,"level":1},"2026-08-26":{"count":1,"level":1},"2026-08-27":{"count":2,"level":1},"2026-08-28":{"count":2,"level":1},"2026-09-13":{"count":6,"level":3},"2026-09-14":{"count":6,"level":3},"2026-09-15":{"count":2,"level":1},"2026-09-17":{"count":5,"level":2},"2026-09-21":{"count":5,"level":2},"2026-09-23":{"count":4,"level":2},"2026-09-24":{"count":4,"level":2},"2026-09-25":{"count":2,"level":1},"2026-09-27":{"count":2,"level":1},"2026-09-28":{"count":2,"level":1},"2026-10-03":{"count":8,"level":3},"2026-10-04":{"count":5,"level":2},"2026-10-20":{"count":12,"level":4},"2026-10-21":{"count":3,"level":2},"2026-10-22":{"count":54,"level":4},"2026-11-11":{"count":5,"level":2},"2026-11-13":{"count":2,"level":1},"2026-11-25":{"count":3,"level":2},"2026-12-01":{"count":9,"level":3},"2026-12-04":{"count":8,"level":3},"2026-12-05":{"count":2,"level":1},"2026-12-06":{"count":5,"level":2}},"from":"2025-12-07","to":"2026-12-06","updatedAt":"2026-12-06T23:19:55.306Z","sparse":true,"solved":{"All":{"count":114,"total":4137},"Easy":{"count":61,"total":979},"Medium":{"count":49,"total":2160},"Hard":{"count":4,"total":998}}}};
function LeetCodeLogo({size=19}) {
  return <img className="leetcode-mark" src="https://cdn.simpleicons.org/leetcode/FFFFFF" width={size} height={size} alt="" aria-hidden="true"/>;
}
function SolvedProgress({solved}) {
  if (!solved?.All) return <p className="activity-unavailable">Solved statistics are temporarily unavailable.</p>;
  const total=solved.All;
  const pct=total.total ? Math.min(100,100*total.count/total.total) : 0;
  return <div className="activity-solved" aria-label={total.count+' of '+total.total+' problems solved'}>
    <div className="solved-ring"><svg viewBox="0 0 100 100" aria-hidden="true"><circle className="ring-track" cx="50" cy="50" r="43" fill="none" strokeWidth="6"/><circle className="ring-progress" cx="50" cy="50" r="43" fill="none" strokeWidth="6" pathLength="100" strokeDasharray={pct+' 100'} strokeLinecap="round"/></svg><div className="ring-copy"><strong>{total.count}</strong><small>/ {total.total.toLocaleString()}</small><small>Solved</small></div></div>
    <div className="difficulty-list">{['Easy','Medium','Hard'].map(name=>{const row=solved[name];if(!row)return null;return <div className={'difficulty-row '+name.toLowerCase()} key={name}><span>{name}</span><strong>{row.count} / {row.total.toLocaleString()}</strong><div className="difficulty-track"><span style={{width:(row.total ? Math.min(100,row.count/row.total*100):0)+'%'}}/></div></div>})}</div>
  </div>;
}
function ActivityCalendar({data,range,platform}) {
  const [selected,setSelected]=useState('');
  useEffect(()=>setSelected(''),[range,data]);
  if(!data?.from||!data?.to)return <p className="activity-unavailable">Daily activity is currently unavailable.</p>;
  const end=new Date(data.to+'T00:00:00Z');
  const start=new Date(end);start.setUTCDate(start.getUTCDate()-range+1);
  const dateKey=d=>d.toISOString().slice(0,10);
  const weeks=[];
  const first=new Date(start);first.setUTCDate(first.getUTCDate()-first.getUTCDay());
  let count=0,active=0;
  for(let week=new Date(first);week<=end;week.setUTCDate(week.getUTCDate()+7)){
    const dates=[];let month='';
    for(let i=0;i<7;i++){
      const day=new Date(week);day.setUTCDate(day.getUTCDate()+i);
      const key=dateKey(day);if(day<start||day>end){dates.push(null);continue;}
      if(day.getUTCDate()===1||key===dateKey(start))month=day.toLocaleString('en',{month:'short',timeZone:'UTC'});
      const record=data.days?.[key]||(data.sparse&&key>=data.from&&key<=data.to?{count:0,level:0}:null);
      if(record){count+=record.count;active+=record.count>0?1:0;}
      dates.push({key,record});
    }
    weeks.push({key:dateKey(week),month,dates});
  }
  const unit=platform==='github'?'contributions':'submissions';
  return <>
    <strong className="activity-total">{count.toLocaleString()} {unit}</strong>
    <small className="activity-caption">{active} active days · {range===365?'Past year':'Past 60 days'}</small>
    <div className="activity-scroll"><div className="activity-calendar" data-range={range} aria-label={unit+' calendar'}>
      {weeks.map(week=><React.Fragment key={week.key}><span className="activity-month">{week.month}</span>{week.dates.map((day,i)=>{if(!day)return <span key={i}/>;const label=day.key+': '+(day.record?day.record.count+' '+unit:'Data unavailable');return <button key={day.key} className="activity-day" type="button" data-level={day.record?.level??0} data-missing={!day.record} title={label} aria-label={label} onClick={()=>setSelected(label)} onFocus={()=>setSelected(label)}/>})}</React.Fragment>)}
    </div></div>
    <div className="activity-legend">Less {[0,1,2,3,4].map(n=><span key={n} className="activity-swatch" data-level={n}/>)} More</div>
    <div className="activity-detail" aria-live="polite">{selected||'Select a day to see activity.'}</div>
    <small className="activity-date">{dateKey(start)} to {data.to}</small>
  </>;
}
function ActivityPanel(){
  const [range,setRange]=useState(365);
  const [data,setData]=useState(activitySnapshot);
  const [status,setStatus]=useState({github:'Saved snapshot',leetcode:'Saved snapshot'});
  useEffect(()=>{
    let alive=true;
    const controller=new AbortController();
    const refresh=async()=>{
      try{
        const response=await fetch('/api/activity',{signal:controller.signal});
        if(!response.ok)throw Error('Activity unavailable');
        const fresh=await response.json();
        if(!alive)return;
        setData(previous=>({github:fresh.github?.days?fresh.github:previous.github,leetcode:fresh.leetcode?.days?{...fresh.leetcode,solved:fresh.leetcode.solved||previous.leetcode?.solved}:previous.leetcode}));
        setStatus({github:fresh.github?.days?'Live data':'Saved snapshot',leetcode:fresh.leetcode?.days&&fresh.leetcode.solved?'Live data':fresh.leetcode?.days?'Live calendar; saved solved counts':'Saved snapshot'});
      }catch(error){if(alive)setStatus({github:'Saved snapshot',leetcode:'Saved snapshot'});}
    };
    refresh();
    const timer=setInterval(refresh,300000);
    return()=>{alive=false;controller.abort();clearInterval(timer)};
  },[]);
  return <div className="activity-section"><section className="activity-panel" aria-label="Coding activity">
    <div className="activity-heading"><div><span className="section-number">CODING PROFILES</span><h2>Coding activity.</h2></div><div className="activity-range" role="group" aria-label="Activity time range"><button type="button" aria-pressed={range===365} onClick={()=>setRange(365)}>Past year</button><button type="button" aria-pressed={range===60} onClick={()=>setRange(60)}>Past 2 months</button></div></div>
    <div className="activity-columns">
      <article className="activity-card"><div className="activity-title"><a href="https://github.com/YashasHK-06" target="_blank" rel="noreferrer"><Github size={20}/> GitHub <ArrowUpRight size={14}/></a></div><ActivityCalendar data={data.github} range={range} platform="github"/><small className="activity-status">{status.github} · {data.github?.updatedAt?new Date(data.github.updatedAt).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'}):'Unavailable'} IST</small></article>
      <article className="activity-card"><div className="activity-title"><a href="https://leetcode.com/u/Yashas_H_K/" target="_blank" rel="noreferrer"><LeetCodeLogo size={21}/> LeetCode <ArrowUpRight size={14}/></a></div><SolvedProgress solved={data.leetcode?.solved}/><ActivityCalendar data={data.leetcode} range={range} platform="leetcode"/><small className="activity-status">{status.leetcode} · {data.leetcode?.updatedAt?new Date(data.leetcode.updatedAt).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'}):'Unavailable'} IST</small></article>
    </div><p className="activity-updated">Refreshes automatically every five minutes while this page is open. Source platforms may update with a delay.</p>
  </section></div>;
}


const commands = [
  ['home','Home'], ['projects','Project workspace'], ['about','About me'],
  ['skills','Technical skills'], ['education','Education'], ['arcade','Play games'],
  ['contact','Get in touch'], ['resume','Open resume PDF']
];
function CommandBar() {
  const [value,setValue]=useState('');
  const [open,setOpen]=useState(false);
  const [active,setActive]=useState(0);
  const [error,setError]=useState(false);
  const inputRef=useRef(null);
  const boxRef=useRef(null);
  const input=value.trim().toLowerCase();
  const term=input.startsWith('/')?input.slice(1):input;
  const choices=commands.filter(([key,label])=>!term||key.startsWith(term)||label.toLowerCase().includes(term));
  useEffect(()=>{
    const close=e=>{if(boxRef.current&&!boxRef.current.contains(e.target))setOpen(false)};
    const shortcut=e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();inputRef.current?.focus();setOpen(true)}};
    document.addEventListener('pointerdown',close);
    document.addEventListener('keydown',shortcut);
    return()=>{document.removeEventListener('pointerdown',close);document.removeEventListener('keydown',shortcut)};
  },[]);
  const run=key=>{
    setValue('');setError(false);setOpen(false);setActive(0);
    if(key==='resume'){window.open('/resume.pdf','_blank','noopener,noreferrer');return;}
    window.location.hash='/'+key;
  };
  const submit=e=>{
    e.preventDefault();
    const exact=commands.find(([key])=>key===term);
    if(exact){run(exact[0]);return;}
    if(term && choices.length&&choices[active]){run(choices[active][0]);return;}
    setError(true);setOpen(true);
  };
  return <div className="command-box" ref={boxRef}>
    <div className="command-title"><Terminal size={16}/><span>Command console</span><kbd>Ctrl K</kbd></div>
    <form className="command-form" onSubmit={submit}>
      <span className="command-prompt" aria-hidden="true">&gt;_</span>
      <input ref={inputRef} value={value} placeholder="/projects" aria-label="Navigation command" role="combobox" aria-autocomplete="list" aria-expanded={open} aria-controls="command-options" aria-activedescendant={open&&choices[active]?'command-'+choices[active][0]:undefined} autoComplete="off" spellCheck={false}
        onFocus={()=>setOpen(true)} onChange={e=>{setValue(e.target.value);setOpen(true);setActive(0);setError(false)}}
        onKeyDown={e=>{if(e.key==='Escape'){setOpen(false);setError(false)}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();setOpen(true);setActive(i=>Math.max(0,Math.min(choices.length-1,i+(e.key==='ArrowDown'?1:-1))))}}}/>
      <button type="submit" aria-label="Run command"><ArrowRight size={17}/></button>
    </form>
    {open&&<div className="command-options" id="command-options" role="listbox" aria-label="Available commands">
      {choices.map(([key,label],i)=><button key={key} id={'command-'+key} type="button" role="option" aria-selected={active===i} onMouseEnter={()=>setActive(i)} onClick={()=>run(key)}><code>/{key}</code><span>{label}</span></button>)}
      {!choices.length&&<p className="command-error" role="status">{error?'404 — Command not found.':'No matching command.'} Try /home or /projects.</p>}
    </div>}
    {!open&&<p className="command-hint">Type / or select a shortcut to navigate.</p>}
    <div className="command-shortcuts">{['projects','resume','skills','arcade'].map(key=><button key={key} type="button" onClick={()=>run(key)}>/{key}</button>)}</div>
  </div>;
}

const pages = [['Home', 'home'], ['Projects', 'projects'], ['About', 'about'], ['Skills', 'skills'], ['Arcade', 'arcade'], ['Education', 'education'], ['Contact', 'contact']];
const pageNames = Object.fromEntries(pages.map(([name, route]) => [route, name]));
function readPage() {
  const route = window.location.hash.replace(/^#\/?/, '').split('/')[0];
  return !route ? 'home' : Object.prototype.hasOwnProperty.call(pageNames, route) ? route : 'not-found';
}

function App() {
  const [page, setPage] = useState(readPage);
  const mainRef = useRef(null);
  useEffect(() => {
    const navigate = () => setPage(readPage());
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, []);
  useEffect(() => {
    document.title = page === 'home' ? 'Yashas HK | Software Engineer' : (pageNames[page] || '404') + ' | Yashas HK';
    setMenu(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
    mainRef.current?.focus({ preventScroll: true });
  }, [page]);
  const [menu, setMenu] = useState(false);
  const [light, setLight] = useState(false);
  const [category, setCategory] = useState('All');
  const [view, setView] = useState('grid');
  const clock = useBengaluruClock();
  const filters = ['All', 'Full-stack', 'Frontend', 'AI', 'Live demos'];
  const orderedProjects = [...projects].sort((a, b) => {
    const order = ['05', '01', '08', '06', '03', '04', '07', '02'];
    return order.indexOf(a.num) - order.indexOf(b.num);
  });
  const visibleProjects = orderedProjects.filter(p => {
    const matchesCategory = category === 'All' ||
      (category === 'Live demos' ? p.links?.some(([label]) => label === 'Live demo') :
        p.type.split(' / ').includes(category.toUpperCase()));
    return matchesCategory;
  });
  return <div className={light ? 'site light-theme' : 'site'}>
    <header className="header">
      <a className="logo" href="#/home">Y<span>.</span></a>
      <nav className={menu ? 'nav open' : 'nav'}>
        {pages.filter(([, route]) => route !== 'contact').map(([name, route]) => <a key={route} href={'#/' + route} aria-current={page === route ? 'page' : undefined} onClick={() => setMenu(false)}>{name}</a>)}
        <a className="nav-contact" href="#/contact" aria-current={page === 'contact' ? 'page' : undefined}>Let's talk <ArrowUpRight size={15}/></a>
      </nav>
      <button className="theme-toggle" onClick={() => setLight(v => !v)} aria-label={light ? 'Switch to dark theme' : 'Switch to light theme'}>{light ? <Moon size={17}/> : <Sun size={17}/>}</button>
      <button className="menu" aria-label="Toggle menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button>
    </header>
    <main ref={mainRef} tabIndex={-1} style={{ outline: 'none' }}>
      {page === 'home' ? <>
      <section className="hero section" id="home">
        <div className="hero-inner">
          <div className="availability"><span className="live-dot"/> OPEN TO OPPORTUNITIES</div>
          <p className="eyebrow">YASHAS HK / SOFTWARE ENGINEERING STUDENT</p>
          <h1>Learning by<br/><span className="gradient-text">building.</span></h1>
          <p className="hero-copy">I'm a Computer Science student in Bengaluru. I build web applications using React, Node.js and JavaScript, and explore practical uses of AI. Here's a collection of my projects and experiments.</p>
          <div className="hero-actions"><a className="primary" href="#/projects">Explore my work <ArrowUpRight size={18}/></a><a className="secondary" href="./resume.pdf" download="Yashas_HK_CV.pdf"><Download size={17}/> Download CV</a></div>
          <div className="hero-footer">
            <div className="socials"><a href="https://github.com/YashasHK-06" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19}/></a><a href="https://www.linkedin.com/search/results/people/?keywords=Yashas%20HK" target="_blank" rel="noreferrer" aria-label="Search LinkedIn for Yashas HK"><Linkedin size={19}/></a><a href="https://leetcode.com/u/Yashas_H_K/" target="_blank" rel="noreferrer" aria-label="LeetCode profile" title="LeetCode"><LeetCodeLogo/></a><a href="mailto:yashas.hk06@gmail.com" aria-label="Email"><Mail size={19}/></a></div>
            <a className="scroll" href="#/about">MORE ABOUT ME <ArrowRight size={15}/></a>
          </div>
        </div>
        <aside className="hero-console" aria-label="Quick navigation">
          <CommandBar/>
          <div className="blr-clock"><div className="clock-heading"><span className="live-dot"/> LIVE LOCAL TIME</div><div className="clock-time"><Clock3 size={17}/>{clock.time}</div><div className="clock-date">{clock.date}</div><div className="clock-place"><MapPin size={13}/> BENGALURU, INDIA · IST</div></div>
        </aside>
      </section>
      <ActivityPanel/>
      <div className="home-shortcuts">
        {[
          ['projects', 'Projects', 'Explore my work', Layers3],
          ['skills', 'Skills', 'My technical toolkit', Code2],
          ['education', 'Education', 'Academic background', GraduationCap],
          ['arcade', 'Arcade', 'Play a few games', Gamepad2]
        ].map(([route, title, subtitle, Icon]) => <a className="home-shortcut" key={route} href={'#/' + route}><Icon size={21}/><span><strong>{title}</strong><small>{subtitle}</small></span><ArrowUpRight size={15}/></a>)}
      </div>
      </> : <div className="page-shell">
      <nav className="page-breadcrumb" aria-label="Breadcrumb"><a href="#/home">Home</a><span aria-hidden="true">/</span><span aria-current="page">{pageNames[page] || "404"}</span></nav>
      {page === 'not-found' && <section className="section command-not-found"><span className="section-number">404 / PAGE NOT FOUND</span><h2>Wrong turn.</h2><p className="muted">That page does not exist.</p><a className="text-link" href="#/home">Back to home <ArrowRight size={16}/></a></section>}
      {page === 'about' && <section id="about" className="section about">
        <div className="section-heading"><span className="section-number">01 / ABOUT</span><h2>Curious mind.<br/><span className="muted">Builder at heart.</span></h2><p>Building useful software, solving problems, and learning with every project.</p></div>
        <div className="about-profile">
          <article className="profile-intro">
            <div className="profile-label"><Terminal size={15}/> Developer profile</div>
            <h3>Hi, I'm Yashas HK.</h3>
            <p>I'm a Computer Science and Engineering student at Bangalore Institute of Technology. I enjoy turning ideas into working applications, from responsive interfaces to APIs and databases.</p>
            <p>I'm currently improving my full-stack development skills, experimenting with AI and practicing data structures and algorithms in Java.</p>
            <div className="profile-meta"><span><MapPin size={14}/> Bengaluru, India</span><span><GraduationCap size={15}/> Class of 2027</span><span><Code2 size={14}/> CSE student</span></div>
            <a className="text-link cv-link" href="./resume.pdf" download="Yashas_HK_CV.pdf"><Download size={17}/> Download my CV <ArrowUpRight size={15}/></a>
          </article>
          <article className="profile-achievement">
            <div className="profile-label"><Layers3 size={15}/> College &amp; collaboration</div>
            <h3>Learning with a team.</h3>
            <p>Alongside coursework and personal projects, I enjoy collaborating on practical software ideas and learning from the people I work with.</p>
            <div className="profile-role"><Database size={18}/><div><strong>Database management</strong><small>Worked primarily on the database for our AI Examination Monitoring System.</small></div></div>
            <div className="profile-role"><Layers3 size={18}/><div><strong>Team collaboration</strong><small>Led the project team and coordinated our work.</small></div></div>
            <div className="profile-role"><Trophy size={18}/><div><strong>College project expo</strong><small>Our examination monitoring project received first prize.</small></div></div>
            <a className="text-link" href="#/projects">Explore my projects <ArrowUpRight size={15}/></a>
          </article>
        </div>
        <div className="profile-focus-grid">
          <article className="profile-focus"><div className="profile-label"><Code2 size={17}/> 01 / Build</div><h3>Full-stack development</h3><p>Creating responsive web applications with React, Node.js, APIs and databases.</p></article>
          <article className="profile-focus"><div className="profile-label"><Terminal size={17}/> 02 / Solve</div><h3>Problem solving</h3><p>Developing stronger algorithmic thinking through DSA practice in Java.</p></article>
          <article className="profile-focus"><div className="profile-label"><Sparkles size={17}/> 03 / Explore</div><h3>Applied AI</h3><p>Exploring how AI can be integrated into useful, real-world software.</p></article>
        </div>
      </section>}

      {page === 'projects' && <section id="projects" className="section projects">
        <div className="section-heading">
          <span className="section-number">02 / PROJECTS</span>
          <div className="heading-line"><h2>Project <span className="gradient-text">workspace.</span></h2></div>
          <p>Browse my applications by category and explore their live demos.</p>
        </div>
        <div className="project-portal">
          <aside className="portal-sidebar" aria-label="Project profile">
            <div className="portal-identity"><img className="portal-avatar" src="https://avatars.githubusercontent.com/u/197676148?v=4" alt="GitHub profile photo" width="68" height="68" loading="lazy"/><h3>Yashas HK</h3><p className="portal-handle">@YashasHK-06</p></div>
            <p className="portal-label">GitHub overview</p>
            <div className="portal-stat"><span>Public repositories</span><strong>41</strong></div>
            <p className="portal-label">Selected repositories</p>
            <div className="portal-repositories">{['QueueManagement', 'SEO-Rank', 'MoodFlix', 'Endloops', 'ChatBot-ReactJS', 'Pokemon-card-generation'].map(name => <a key={name} href={'https://github.com/YashasHK-06/' + name} target="_blank" rel="noreferrer"><Code2 size={14}/>{name}</a>)}</div>
            <a className="portal-profile" href="https://github.com/YashasHK-06" target="_blank" rel="noreferrer"><Github size={16}/> GitHub overview <ArrowUpRight size={13}/></a>
            <a className="portal-profile" href="https://github.com/YashasHK-06?tab=repositories" target="_blank" rel="noreferrer">All repositories <ArrowUpRight size={13}/></a>
            <p className="portal-note">Public repository count checked 7 Dec 2026.</p>
          </aside>
          <div className="portal-main">
        <div className="project-toolbar">
          <div className="project-filters" role="group" aria-label="Filter projects">
            {filters.map(item => <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
          <div className="project-controls">
            <div className="view-switch" role="group" aria-label="Project layout">
              <button type="button" aria-pressed={view === 'grid'} onClick={() => setView('grid')}><LayoutGrid size={15}/> Grid</button>
              <button type="button" aria-pressed={view === 'list'} onClick={() => setView('list')}><List size={15}/> List</button>
            </div>
          </div>
        </div>
        {visibleProjects.length ? <div className={'project-grid' + (view === 'list' ? ' list-view' : '')}>
          {visibleProjects.map(p => {
            const PreviewIcon = ({'01': Database, '02': Zap, '03': Play, '04': Terminal, '05': List, '06': Layers3, '07': Sparkles, '08': Code2})[p.num] || Code2;
            return <article className={'project-card ' + p.tone} key={p.num}>
              <div className="project-visual" aria-hidden="true"><div><span className="visual-label">PROJECT / {p.num}</span><span className="preview-title">{p.previewTitle || p.title}</span></div><PreviewIcon size={48}/></div>
              <div className="project-content">
                <span className="project-type">{p.type}</span><h3>{p.title}</h3><p>{p.description}</p>
                <div className="tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
                <div className="project-detail">{p.details}</div>
                {p.links && <div className="project-links">{p.links.map(([label, url]) => <a className={'text-link' + (label === 'Live demo' ? ' demo-link' : '')} key={url} href={url} target="_blank" rel="noreferrer" aria-label={p.title + ': ' + label}>{label} <ArrowUpRight size={14}/></a>)}</div>}
              </div>
            </article>;
          })}
        </div> : <p className="empty-projects">No projects in this category. <button type="button" onClick={() => setCategory('All')}>Show all projects</button></p>}
          </div>
        </div>
      </section>}

      {page === 'skills' && <section id="skills" className="section skills">
        <div className="section-heading"><span className="section-number">03 / MY TOOLKIT</span><h2>Tools of the <span className="gradient-text">trade.</span></h2><p>Technologies I use to bring ideas to life.</p></div>
        <div className="skills-grid">{groups.map(g => { const Icon = g.icon; return <div className="skill-card" key={g.title}><div className="skill-icon"><Icon/></div><h3>{g.title}</h3><div className="skill-list">{g.items.map(item => <span key={item}>{item}</span>)}</div></div>; })}</div>
        <article className="education-card" style={{marginTop: 24}}>
          <div className="edu-icon"><LeetCodeLogo size={27}/></div>
          <div className="education-record"><span className="project-type">PROBLEM SOLVING</span><h3>LeetCode</h3><p>Practicing data structures and algorithms in Java.</p><a className="text-link" href="https://leetcode.com/u/Yashas_H_K/" target="_blank" rel="noreferrer">Yashas_H_K · View profile <ArrowUpRight size={15}/></a></div>
        </article>
      </section>}

      {page === 'arcade' && <Games/>}

      {page === 'education' && <section id="education" className="section education">
        <div className="section-heading"><span className="section-number">06 / BACKGROUND</span><h2>Always <span className="gradient-text">learning.</span></h2></div>
        <div className="education-timeline">
          <article className="education-card"><div className="edu-icon"><GraduationCap size={27}/></div><div className="education-record"><span className="project-type">UNDERGRADUATE</span><h3>Bangalore Institute of Technology</h3><p>BE, Computer Science and Engineering</p><p>Bengaluru, Karnataka</p></div><div className="education-result"><strong>2027</strong><small>Expected graduation</small></div></article>
          <article className="education-card"><div className="edu-icon"><GraduationCap size={27}/></div><div className="education-record"><span className="project-type">CLASS XII</span><h3>Narayana PU College</h3><p>Karnataka State Board</p></div><div className="education-result"><strong>86%</strong><small>Percentage</small></div></article>
          <article className="education-card"><div className="edu-icon"><GraduationCap size={27}/></div><div className="education-record"><span className="project-type">CLASS X</span><h3>Santhome Public School</h3><p>ICSE</p></div><div className="education-result"><strong>86%</strong><small>Percentage</small></div></article>
        </div>
        <div className="interest-line"><span>BEYOND THE CODE</span><p>Gym <b>✳</b> Gaming <b>✳</b> Music</p></div>
      </section>}

      {page === 'contact' && <section className="section contact" id="contact"><span className="section-number">07 / LET'S CONNECT</span><div className="contact-inner"><div className="availability"><span className="live-dot"/> OPEN TO OPPORTUNITIES</div><h2>Have something<br/><span className="gradient-text">in mind?</span></h2><p>Whether it's a project, an opportunity, or just a conversation about tech, my inbox is open.</p><a className="contact-button" href="mailto:yashas.hk06@gmail.com">Say hello <ArrowUpRight size={24}/></a></div></section>}
      </div>}
    </main>
    <footer><a className="logo" href="#/home">Y<span>.</span></a><div><a href="https://github.com/YashasHK-06" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="https://leetcode.com/u/Yashas_H_K/" target="_blank" rel="noreferrer">LEETCODE ↗</a><a href="mailto:yashas.hk06@gmail.com">EMAIL ↗</a><a href="#/home">HOME ↗</a></div></footer>
  </div>;
}
createRoot(document.getElementById('root')).render(<App/>);
