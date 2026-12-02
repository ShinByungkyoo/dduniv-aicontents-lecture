import { useMemo, useState } from 'react';
import { CATEGORIES, LECTURES } from './lectures.js';

function Header() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a href="/" className="site-brand">
          <div className="site-brand-mark">동덕</div>
          <div className="site-brand-text">
            <span className="site-brand-title">동덕여자대학교 강의자료실</span>
            <span className="site-brand-sub">DONGDUK WOMEN'S UNIVERSITY · LECTURE PORTAL</span>
          </div>
        </a>
      </div>
    </header>
  );
}

function Footer() {
  return <footer className="site-footer">© 동덕여자대학교 AI콘텐츠제작 · 강의자료 공유 포털</footer>;
}

function hostOf(url) {
  try { return new URL(url).hostname; } catch { return url; }
}

export default function App() {
  const [category, setCategory] = useState('전체');
  const [q, setQ] = useState('');

  const items = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return LECTURES
      .map((l, i) => ({ ...l, no: i + 1 }))
      .filter((l) => category === '전체' || l.category === category)
      .filter((l) => !needle || (l.title + ' ' + l.desc).toLowerCase().includes(needle));
  }, [category, q]);

  return (
    <>
      <Header />
      <div className="page-title-band">
        <div className="page-title-band-inner">
          <h1>전체 강의자료</h1>
          <p>AI콘텐츠제작 수업의 모든 강의자료를 한곳에서 볼 수 있습니다. 로그인 없이 누구나 열람할 수 있습니다.</p>
        </div>
      </div>

      <main className="page">
        <div className="catalog-toolbar">
          <div className="section-tabs">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                className={'section-tab ' + (category === c ? 'active' : '')}
                onClick={() => setCategory(c)}
              >{c}</button>
            ))}
          </div>
          <input
            className="catalog-search"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="강의 검색..."
            aria-label="강의 검색"
          />
        </div>

        <p className="catalog-count">총 {items.length}개 강의</p>

        {items.length === 0 ? (
          <div className="catalog-empty">조건에 맞는 강의가 없습니다.</div>
        ) : (
          <ul className="catalog-grid">
            {items.map((l) => (
              <li key={l.url}>
                <a className="catalog-card" href={l.url} target="_blank" rel="noreferrer">
                  <div className="catalog-card-head">
                    <span className="catalog-no">{String(l.no).padStart(2, '0')}</span>
                    <span className="tag">{l.category}</span>
                  </div>
                  <h2 className="catalog-title">{l.title}</h2>
                  <p className="catalog-desc">{l.desc}</p>
                  <div className="catalog-foot">
                    <span className="catalog-host">{hostOf(l.url)}</span>
                    <span className="catalog-open">열기 ↗</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        )}
      </main>
      <Footer />
    </>
  );
}
