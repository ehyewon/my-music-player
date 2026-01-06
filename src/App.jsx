import React from 'react';
import './App.css'; // 스타일 파일을 불러옵니다.

function App() {
  return (
    <div className="app-container">
      {/* 1. 왼쪽 사이드바 (메뉴) */}
      <aside className="sidebar">
        <h1 className="logo">My Music</h1>
        <ul className="menu">
          <li className="active">🏠 홈</li>
          <li>🔍 검색</li>
          <li>📚 라이브러리</li>
        </ul>
      </aside>

      {/* 2. 메인 콘텐츠 (노래 목록) */}
      <main className="main-content">
        <h2>🔥 오늘의 추천 리스트</h2>
        <div className="playlist">
          <p>여기에 노래 목록이 뜰 거예요.</p>
          {/* 나중에 여기에 노래 컴포넌트를 넣을 겁니다 */}
        </div>
      </main>

      {/* 3. 하단 플레이어 바 */}
      <footer className="player-bar">
        <div className="track-info">노래 제목 - 가수</div>
        <div className="controls">⏯️ 재생 컨트롤</div>
        <div className="volume">🔊 볼륨</div>
      </footer>
    </div>
  );
}

export default App;