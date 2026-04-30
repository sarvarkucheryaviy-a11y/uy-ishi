import React, { useState } from 'react'
import './App.css'

// ── Data ──────────────────────────────────────────────────────────────────────
const MOVIES = [
  { id:1, title:'Neon Horizon',       genre:'Sci-Fi',    year:'2024', rating:'8.4', emoji:'🌆', gradient:'linear-gradient(135deg,#0f0c29,#302b63,#24243e)', badge:'Trending', badgeClass:'badge-trending', meta:'New release' },
  { id:2, title:'The Silent Witness', genre:'Thriller',  year:'2024', rating:'7.9', emoji:'🕵️', gradient:'linear-gradient(135deg,#1a1a2e,#16213e,#0f3460)',  badge:'New',      badgeClass:'badge-new',      meta:'Critically acclaimed' },
  { id:3, title:'Final Frontier',     genre:'Action',    year:'2024', rating:'8.1', emoji:'🚀', gradient:'linear-gradient(135deg,#0d0d0d,#1a0533,#0d1b2a)',  badge:'Trending', badgeClass:'badge-trending', meta:'Box office hit' },
  { id:4, title:'Eclipse',            genre:'Drama',     year:'2024', rating:'7.6', emoji:'🌑', gradient:'linear-gradient(135deg,#1c1c1c,#2d132c,#1c1c1c)',  badge:'New',      badgeClass:'badge-new',      meta:'Award winner' },
  { id:5, title:'The Midnight Sky',   genre:'Sci-Fi',    year:'2024', rating:'8.2', emoji:'🌌', gradient:'linear-gradient(135deg,#0a0a2e,#1a1a4e,#0a2244)',  badge:'Trending', badgeClass:'badge-trending', meta:'Watch till midnight' },
  { id:6, title:'Retro Drive',        genre:'Action',    year:'2024', rating:'7.5', emoji:'🚗', gradient:'linear-gradient(135deg,#2d1b00,#5c3a00,#8b5e00)',  badge:'New',      badgeClass:'badge-new',      meta:'Nos. 45 Nationwide' },
  { id:7, title:'Project Genesis',    genre:'Sci-Fi',    year:'2024', rating:'8.0', emoji:'🌍', gradient:'linear-gradient(135deg,#003d1a,#005c28,#001a0d)',  badge:'Trending', badgeClass:'badge-trending', meta:'Trending now' },
  { id:8, title:'Deep Silence',       genre:'Drama',     year:'2024', rating:'7.8', emoji:'🌊', gradient:'linear-gradient(135deg,#001433,#002966,#001433)',  badge:'New',      badgeClass:'badge-new',      meta:'Critically acclaimed' },
]

const POPULAR = { Action: [MOVIES[4],MOVIES[5],MOVIES[6],MOVIES[7]], Comedy: [MOVIES[0],MOVIES[1],MOVIES[2],MOVIES[3]] }

const REVIEWS = [
  { name:'Alex Johnson', ago:'3 days ago', rating:10, avatar:'linear-gradient(135deg,#667eea,#764ba2)', text:"A masterpiece of modern cinema. The visual effects and Hans Zimmer's score are absolutely breathtaking. A must-watch on the biggest screen possible." },
  { name:'Sarah Williams', ago:'1 week ago', rating:9, avatar:'linear-gradient(135deg,#f093fb,#f5576c)', text:"Emotionally resonant and scientifically ambitious. It tackles complex themes of love and time with such grace. Nolan at his best." },
]

const FAVORITES = [
  { id:10, title:'Interstellar', sub:'Nolan • 2014', emoji:'🪐', gradient:'linear-gradient(135deg,#001433,#003366)' },
  { id:11, title:'The Dark Knight', sub:'Nolan • 2008', emoji:'🦇', gradient:'linear-gradient(135deg,#1a1a1a,#333)' },
  { id:12, title:'Spirited Away', sub:'2001 • Animation', emoji:'🐉', gradient:'linear-gradient(135deg,#1a3a2a,#0d5c3a)' },
  { id:13, title:'Pulp Fiction', sub:'Tarantino • Crime', emoji:'🎭', gradient:'linear-gradient(135deg,#2d1b00,#5c3a00)' },
]

const NAV = [
  { id:'home',     icon:'🏠', label:'Home'      },
  { id:'search',   icon:'🔍', label:'Search'    },
  { id:'download', icon:'⬇️', label:'Downloads' },
  { id:'watchlist',icon:'❤️', label:'Watchlist' },
  { id:'profile',  icon:'👤', label:'Profile'   },
]

// ── Shared ────────────────────────────────────────────────────────────────────
function SubHeader({ title, onBack, rightIcon, onRight }) {
  return (
    <header className="sub-header">
      <button className="icon-btn" onClick={onBack}>←</button>
      <span className="sub-title">{title}</span>
      <button className="icon-btn" onClick={onRight}>{rightIcon || '⋯'}</button>
    </header>
  )
}

function BottomNav({ active, onSelect }) {
  return (
    <nav className="bottom-nav" id="bottom-nav">
      {NAV.map(item => (
        <button key={item.id} id={`nav-${item.id}`}
          className={`nav-item ${active===item.id?'active':''}`}
          onClick={() => onSelect(item.id)}>
          <span className="nav-icon">{item.icon}</span>
          <span className="nav-label">{item.label}</span>
        </button>
      ))}
    </nav>
  )
}

// ── Page: Home ────────────────────────────────────────────────────────────────
function HomePage({ onMovieClick, onNav, navTab }) {
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState('Action')

  return (
    <div className="app">
      <header className="header">
        <div className="logo"><div className="logo-icon">🎬</div><span className="logo-text">CINESTREAM</span></div>
        <div className="header-actions">
          <button className="icon-btn" id="btn-notif">🔔<span className="notification-dot"/></button>
          <div className="avatar" id="btn-avatar" onClick={() => onNav('profile')}>A</div>
        </div>
      </header>
      <div className="scroll-content">
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input id="search-input" className="search-input" placeholder="Movies, series, actors..." value={search} onChange={e=>setSearch(e.target.value)}/>
        </div>
        {/* Featured */}
        <div className="featured-banner" id="featured-dune" onClick={() => onMovieClick(MOVIES[0])}>
          <div className="featured-bg"/><div className="featured-sand"/>
          <svg className="featured-worm" viewBox="0 0 140 140" fill="none">
            <ellipse cx="70" cy="70" rx="55" ry="30" stroke="white" strokeWidth="8" strokeDasharray="12 6"/>
            <ellipse cx="70" cy="70" rx="35" ry="18" stroke="white" strokeWidth="5" strokeDasharray="8 4"/>
            <circle cx="70" cy="70" r="12" fill="white"/>
          </svg>
          <div className="featured-content">
            <span className="featured-badge">⭐ Featured Premiere</span>
            <h1 className="featured-title">Dune: Awakening</h1>
            <p className="featured-desc">A noble hero fights for control over the galaxy's most valuable resource in this…</p>
            <div className="featured-actions">
              <button className="btn-primary">▶ Watch Now</button>
              <button className="btn-secondary">+ My List</button>
            </div>
          </div>
        </div>
        {/* New Premieres */}
        <section className="section">
          <div className="section-header"><h2 className="section-title">New Premieres</h2><button className="view-all">View all ›</button></div>
          <div className="cards-scroll">
            {MOVIES.slice(0,4).map(m => (
              <div key={m.id} className="movie-card" onClick={() => onMovieClick(m)}>
                <div className="movie-card-poster">
                  <div className="movie-poster-gradient" style={{background:m.gradient}}>{m.emoji}</div>
                  <span className="movie-rating">⭐ {m.rating}</span>
                </div>
                <div className="movie-card-title">{m.title}</div>
                <div className="movie-card-meta">{m.genre} • {m.year}</div>
              </div>
            ))}
          </div>
        </section>
        {/* Family Pass */}
        <div className="family-pass" id="family-pass-banner" onClick={() => onNav('sub')}>
          <div className="family-pass-tag">🏆 Limited Offer</div>
          <div className="family-pass-title">FAMILY PASS SPECIAL</div>
          <p className="family-pass-desc">Stream on 5 devices simultaneously. Get 3 months for the price of 1!</p>
          <button className="btn-claim">Claim Offer</button>
          <div className="family-avatars">
            {[['#667eea','#764ba2','A'],['#f093fb','#f5576c','B'],['#4facfe','#00f2fe','C']].map(([c1,c2,l])=>(
              <div key={l} className="family-avatar" style={{background:`linear-gradient(135deg,${c1},${c2})`}}>{l}</div>
            ))}
            <div className="family-count">+1k</div>
          </div>
        </div>
        {/* Popular */}
        <section className="section">
          <div className="section-header">
            <h2 className="section-title">Popular Movies</h2>
            <div className="category-filters">
              {Object.keys(POPULAR).map(c=>(
                <button key={c} className={`cat-btn ${cat===c?'active':''}`} onClick={()=>setCat(c)}>{c}</button>
              ))}
            </div>
          </div>
          <div className="popular-grid">
            {POPULAR[cat].map(m=>(
              <div key={m.id} className="popular-card" onClick={() => onMovieClick(m)}>
                <div className="popular-poster">
                  <div className="popular-poster-bg" style={{background:m.gradient}}>{m.emoji}</div>
                  <div className="popular-overlay"/>
                  <span className={`popular-badge ${m.badgeClass}`}>{m.badge}</span>
                  <div className="popular-info"><div className="popular-title">{m.title}</div><div className="popular-meta">{m.meta}</div></div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
      <BottomNav active={navTab} onSelect={onNav}/>
    </div>
  )
}

// ── Page: Movie Detail ────────────────────────────────────────────────────────
function MovieDetailPage({ movie, onBack, onNav, navTab }) {
  const [inList, setInList] = useState(false)
  const [review, setReview] = useState('')
  return (
    <div className="app">
      <SubHeader title="Cinema Details" onBack={onBack} rightIcon="⬆️"/>
      <div className="scroll-content">
        {/* Poster */}
        <div className="detail-poster" style={{background:movie.gradient}}>
          <div className="detail-poster-emoji">{movie.emoji}</div>
          <div className="detail-poster-overlay"/>
          <div className="detail-streaming-badge"><span className="streaming-dot"/>NOW STREAMING<span className="streaming-quality">Available in 4K Ultra HD</span></div>
        </div>
        <div className="detail-body">
          <h2 className="detail-title">{movie.title}</h2>
          <div className="detail-meta-row">
            <span className="detail-rating">⭐ {movie.rating}</span>
            <span className="detail-dot">•</span>
            <span>{movie.year}</span>
            <span className="detail-dot">•</span>
            <span className="detail-pg">PG-13</span>
            <span className="detail-dot">•</span>
            <span>2h 49m</span>
          </div>
          <div className="detail-genres">
            {[movie.genre,'Adventure','Drama'].map(g=><span key={g} className="genre-tag">{g}</span>)}
          </div>
          <p className="detail-desc">
            When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot, {movie.title === 'Neon Horizon' ? 'Marcus Cole' : 'Cooper'}, is asked to pilot a spacecraft, along with a team of researchers, to find a new planet for humans.
          </p>
          <div className="detail-actions">
            <button className="btn-primary btn-full" id="btn-detail-watch">⬇ Download Now</button>
            <button className={`btn-secondary btn-full ${inList?'btn-active':''}`} onClick={()=>setInList(v=>!v)}>
              {inList ? '✓ In Watchlist' : '+ Watchlist'}
            </button>
          </div>
          {/* Reviews */}
          <div className="reviews-section">
            <div className="section-header"><h3 className="section-title">User Reviews</h3><button className="view-all">See All</button></div>
            {REVIEWS.map((r,i)=>(
              <div key={i} className="review-card">
                <div className="review-header">
                  <div className="review-avatar" style={{background:r.avatar}}>{r.name[0]}</div>
                  <div className="review-info"><div className="review-name">{r.name}</div><div className="review-ago">{r.ago}</div></div>
                  <div className="review-score">⭐ {r.rating}</div>
                </div>
                <p className="review-text">{r.text}</p>
              </div>
            ))}
            <div className="review-input-wrap">
              <p className="review-input-label">Share your thoughts</p>
              <div className="review-input-row">
                <input className="review-input" placeholder="Write a review..." value={review} onChange={e=>setReview(e.target.value)}/>
                <button className="review-send" onClick={()=>setReview('')}>➤</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <BottomNav active={navTab} onSelect={onNav}/>
    </div>
  )
}

// ── Page: Subscription ────────────────────────────────────────────────────────
const FEATURES = [
  { name:'Ad-free Experience',      free:false, premium:true  },
  { name:'Video Quality',           free:'480p', premium:'4K + HDR' },
  { name:'Offline Mode',            free:false,  premium:true  },
  { name:'Simultaneous Streams',    free:'1',    premium:'4'   },
  { name:'Early Access to Originals',free:false, premium:true  },
  { name:'Customer Support',        free:'Standard', premium:'24/7 Priority' },
]

function SubscriptionPage({ onBack, onNav, navTab }) {
  const [billing, setBilling] = useState('Monthly')
  return (
    <div className="app">
      <SubHeader title="Premium Subscription" onBack={onBack}/>
      <div className="scroll-content">
        {/* Hero */}
        <div className="sub-hero">
          <div className="sub-hero-bg"/>
          <div className="sub-hero-content">
            <div className="sub-hero-tag">🔓 UNLOCK FULL ACCESS</div>
            <h1 className="sub-hero-title">Elevate Your Experience</h1>
            <p className="sub-hero-desc">Stream in high definition, download for offline viewing, and enjoy an uninterrupted experience without ads.</p>
          </div>
        </div>
        {/* Billing toggle */}
        <div className="billing-toggle">
          {['Monthly','Annual'].map(b=>(
            <button key={b} className={`billing-btn ${billing===b?'active':''}`} onClick={()=>setBilling(b)}>{b}</button>
          ))}
        </div>
        {/* Plans */}
        <div className="plans-wrap">
          {/* Basic */}
          <div className="plan-card">
            <div className="plan-name">Basic</div>
            <div className="plan-price"><span className="plan-amount">$0</span><span className="plan-period">/month</span></div>
            <button className="plan-btn plan-btn-current">Current Plan</button>
            <div className="plan-features">
              <div className="pf-item">✅ Ad-supported streaming</div>
              <div className="pf-item">✅ Standard quality (480p)</div>
              <div className="pf-item">✅ 1 device at a time</div>
            </div>
          </div>
          {/* Premium */}
          <div className="plan-card plan-card-premium">
            <div className="plan-popular-badge">MOST POPULAR</div>
            <div className="plan-name">Premium</div>
            <div className="plan-price">
              <span className="plan-amount">${billing==='Annual'?'7.99':'9.99'}</span>
              <span className="plan-period">/month</span>
            </div>
            <button className="plan-btn plan-btn-upgrade" onClick={()=>alert('Upgrading to Premium!')}>UPGRADE NOW</button>
            <div className="plan-features">
              <div className="pf-item">✅ No ads. Ever.</div>
              <div className="pf-item">✅ Ultra HD Quality (4K)</div>
              <div className="pf-item">✅ 4 devices simultaneously</div>
              <div className="pf-item">✅ Unlimited offline downloads</div>
            </div>
          </div>
        </div>
        {/* Compare */}
        <div className="compare-section">
          <h3 className="compare-title">Compare Features</h3>
          <div className="compare-table">
            <div className="compare-row compare-header-row">
              <div className="compare-feat">FEATURE</div>
              <div className="compare-free">FREE</div>
              <div className="compare-prem">PREMIUM</div>
            </div>
            {FEATURES.map((f,i)=>(
              <div key={i} className="compare-row">
                <div className="compare-feat">{f.name}</div>
                <div className="compare-free">{f.free===true?'✓':f.free===false?'✗':f.free}</div>
                <div className={`compare-prem ${f.premium===true||typeof f.premium==='string'?'compare-prem-val':''}`}>
                  {f.premium===true?'✓':f.premium===false?'✗':f.premium}
                </div>
              </div>
            ))}
          </div>
        </div>
        <p className="sub-legal">Subscription automatically renews unless cancelled at least 24 hours before the end of the current period. Manage your subscription in Account Settings. Terms and conditions apply.</p>
      </div>
      <BottomNav active={navTab} onSelect={onNav}/>
    </div>
  )
}

// ── Page: Profile ─────────────────────────────────────────────────────────────
function ProfilePage({ onNav, navTab }) {
  const [profileTab, setProfileTab] = useState('Favorites')
  const tabs = ['Favorites','Watchlist','Reviews']
  return (
    <div className="app">
      <header className="sub-header">
        <div style={{width:38}}/>
        <span className="sub-title">Profile</span>
        <button className="icon-btn">⚙️</button>
      </header>
      <div className="scroll-content">
        {/* User info */}
        <div className="profile-hero">
          <div className="profile-avatar-wrap">
            <div className="profile-avatar">AJ</div>
          </div>
          <h2 className="profile-name">Alex Johnson</h2>
          <div className="profile-role">Movie Enthusiast</div>
          <div className="profile-since">Member since March 2022</div>
          <button className="btn-edit-profile">Edit Profile</button>
        </div>
        {/* Stats */}
        <div className="profile-stats">
          {[['124','FAVORITES'],['45','WATCHLIST'],['12','REVIEWS']].map(([n,l])=>(
            <div key={l} className="profile-stat">
              <div className="profile-stat-num">{n}</div>
              <div className="profile-stat-label">{l}</div>
            </div>
          ))}
        </div>
        {/* Tabs */}
        <div className="profile-tabs">
          {tabs.map(t=><button key={t} className={`profile-tab ${profileTab===t?'active':''}`} onClick={()=>setProfileTab(t)}>{t}</button>)}
        </div>
        {/* Favorites grid */}
        {profileTab==='Favorites' && (
          <div className="fav-grid">
            {FAVORITES.map(f=>(
              <div key={f.id} className="fav-card">
                <div className="fav-poster" style={{background:f.gradient}}>
                  <div className="fav-emoji">{f.emoji}</div>
                  <div className="fav-heart">❤️</div>
                </div>
                <div className="fav-title">{f.title}</div>
                <div className="fav-sub">{f.sub}</div>
              </div>
            ))}
          </div>
        )}
        {profileTab==='Watchlist' && (
          <div className="fav-grid">
            {MOVIES.slice(0,4).map(m=>(
              <div key={m.id} className="fav-card">
                <div className="fav-poster" style={{background:m.gradient}}><div className="fav-emoji">{m.emoji}</div></div>
                <div className="fav-title">{m.title}</div>
                <div className="fav-sub">{m.genre} • {m.year}</div>
              </div>
            ))}
          </div>
        )}
        {profileTab==='Reviews' && (
          <div style={{padding:'0 20px'}}>
            {REVIEWS.map((r,i)=>(
              <div key={i} className="review-card">
                <div className="review-header">
                  <div className="review-avatar" style={{background:r.avatar}}>{r.name[0]}</div>
                  <div className="review-info"><div className="review-name">{r.name}</div><div className="review-ago">{r.ago}</div></div>
                  <div className="review-score">⭐ {r.rating}</div>
                </div>
                <p className="review-text">{r.text}</p>
              </div>
            ))}
          </div>
        )}
        {/* Account Settings */}
        <div className="account-settings">
          <h3 className="settings-title">Account Settings</h3>
          {[['👤','Personal Information'],['🔔','Notifications'],['🔒','Privacy & Security']].map(([icon,label])=>(
            <div key={label} className="settings-item">
              <span className="settings-icon">{icon}</span>
              <span className="settings-label">{label}</span>
              <span className="settings-arrow">›</span>
            </div>
          ))}
        </div>
      </div>
      <BottomNav active={navTab} onSelect={onNav}/>
    </div>
  )
}

// ── Root App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage]       = useState('home')
  const [navTab, setNavTab]   = useState('home')
  const [selectedMovie, setSelectedMovie] = useState(null)

  function handleNav(id) {
    setNavTab(id)
    if (id === 'profile') setPage('profile')
    else if (id === 'sub') setPage('sub')
    else setPage('home')
  }

  function handleMovieClick(movie) {
    setSelectedMovie(movie)
    setPage('detail')
  }

  function handleBack() {
    setPage('home')
    setNavTab('home')
  }

  if (page === 'detail' && selectedMovie)
    return <MovieDetailPage movie={selectedMovie} onBack={handleBack} onNav={handleNav} navTab={navTab}/>
  if (page === 'sub')
    return <SubscriptionPage onBack={handleBack} onNav={handleNav} navTab={navTab}/>
  if (page === 'profile')
    return <ProfilePage onNav={handleNav} navTab={navTab}/>

  return <HomePage onMovieClick={handleMovieClick} onNav={handleNav} navTab={navTab}/>
}
