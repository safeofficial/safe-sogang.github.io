/* SAFE Terminal 쇼케이스 - 공지사항 아래 · 예시 화면 (실제 학회원 · 계좌 데이터 없음) */
(function(){
  var S = [
    { t: '홈 대시보드', d: '뉴스 클리핑 · 경제 캘린더 · 실적 일정을 아침마다 한눈에', v: 'home' },
    { t: '마켓 맵', d: '국내 · 미국 업종별 시가총액과 등락률을 지도로', v: 'map' },
    { t: '밸류에이션', d: '배수 · 컨센서스로 적정주가를 직접 계산', v: 'val' },
    { t: '모의 트레이딩', d: '실시간 시세로 팀 대회 모의 트레이딩', v: 'board' },
    { t: '재무제표', d: '국내 DART · 미국 SEC 공시로 분기 실적과 추이를', v: 'fin' }
  ];
  /* 스크롤 셰이딩: --tp 0 (홈페이지 톤) -> 1 (터미널 검정 · 주황) */
  var M = function(l, d){ return 'color-mix(in oklab,' + d + ' var(--tm),' + l + ')'; };
  var css = `
  #termShow{--tp:0;--tm:calc(var(--tp) * 100%);--tsA:var(--bg,#f8f9fb);--tsB:var(--bg,#f8f9fb);position:relative;padding:1180px 24px 200px;background:linear-gradient(180deg,var(--tsA) 0px,color-mix(in oklab,${M('var(--bg,#f8f9fb)','#000')} 0.27%,var(--tsA)) 37px,color-mix(in oklab,${M('var(--bg,#f8f9fb)','#000')} 1.09%,var(--tsA)) 73px,color-mix(in oklab,${M('var(--bg,#f8f9fb)','#000')} 2.45%,var(--tsA)) 110px,color-mix(in oklab,${M('var(--bg,#f8f9fb)','#000')} 4.32%,var(--tsA)) 147px,color-mix(in oklab,${M('var(--bg,#f8f9fb)','#000')} 6.7%,var(--tsA)) 183px,color-mix(in oklab,${M('var(--bg,#f8f9fb)','#000')} 9.55%,var(--tsA)) 220px,color-mix(in oklab,${M('var(--bg,#f8f9fb)','#000')} 12.84%,var(--tsA)) 257px,color-mix(in oklab,${M('var(--bg,#f8f9fb)','#000')} 16.54%,var(--tsA)) 293px,color-mix(in oklab,${M('var(--bg,#f8f9fb)','#000')} 20.61%,var(--tsA)) 330px,color-mix(in oklab,${M('var(--bg,#f8f9fb)','#000')} 25.0%,var(--tsA)) 367px,color-mix(in oklab,${M('var(--bg,#f8f9fb)','#000')} 29.66%,var(--tsA)) 403px,color-mix(in oklab,${M('var(--bg,#f8f9fb)','#000')} 34.55%,var(--tsA)) 440px,color-mix(in oklab,${M('var(--bg,#f8f9fb)','#000')} 39.6%,var(--tsA)) 477px,color-mix(in oklab,${M('var(--bg,#f8f9fb)','#000')} 44.77%,var(--tsA)) 513px,color-mix(in oklab,${M('var(--bg,#f8f9fb)','#000')} 50.0%,var(--tsA)) 550px,color-mix(in oklab,${M('var(--bg,#f8f9fb)','#000')} 55.23%,var(--tsA)) 587px,color-mix(in oklab,${M('var(--bg,#f8f9fb)','#000')} 60.4%,var(--tsA)) 623px,color-mix(in oklab,${M('var(--bg,#f8f9fb)','#000')} 65.45%,var(--tsA)) 660px,color-mix(in oklab,${M('var(--bg,#f8f9fb)','#000')} 70.34%,var(--tsA)) 697px,color-mix(in oklab,${M('var(--bg,#f8f9fb)','#000')} 75.0%,var(--tsA)) 733px,color-mix(in oklab,${M('var(--bg,#f8f9fb)','#000')} 79.39%,var(--tsA)) 770px,color-mix(in oklab,${M('var(--bg,#f8f9fb)','#000')} 83.46%,var(--tsA)) 807px,color-mix(in oklab,${M('var(--bg,#f8f9fb)','#000')} 87.16%,var(--tsA)) 843px,color-mix(in oklab,${M('var(--bg,#f8f9fb)','#000')} 90.45%,var(--tsA)) 880px,color-mix(in oklab,${M('var(--bg,#f8f9fb)','#000')} 93.3%,var(--tsA)) 917px,color-mix(in oklab,${M('var(--bg,#f8f9fb)','#000')} 95.68%,var(--tsA)) 953px,color-mix(in oklab,${M('var(--bg,#f8f9fb)','#000')} 97.55%,var(--tsA)) 990px,color-mix(in oklab,${M('var(--bg,#f8f9fb)','#000')} 98.91%,var(--tsA)) 1027px,color-mix(in oklab,${M('var(--bg,#f8f9fb)','#000')} 99.73%,var(--tsA)) 1063px,${M('var(--bg,#f8f9fb)','#000')} 1100px,${M('var(--bg,#f8f9fb)','#000')} 100%)}
  #termShow::before{content:'';position:absolute;left:0;right:0;top:0;height:1100px;pointer-events:none;opacity:.1;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='160' height='160' filter='url(%23n)'/></svg>");-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 30%,#000 85%,transparent 100%);mask-image:linear-gradient(180deg,transparent 0,#000 30%,#000 85%,transparent 100%)}
  #termShow .ts-wrap{position:relative;z-index:1}
  #termShow .section-tag{color:${M('var(--accent,#6b8cda)','#fb8b1e')}!important}
  #termShow .section-header h2{color:${M('var(--primary,#2c3e6b)','#ffffff')}}
  #termShow .section-header p{color:${M('var(--text-sub,#5a6278)','#9a9a9a')}}
  #termShow .ts-wrap{max-width:1080px;margin:0 auto}
  #termShow .ts-title{display:inline-flex;align-items:center;gap:22px;font-size:clamp(3rem,6.4vw,5.6rem)!important;font-weight:800!important;letter-spacing:-.04em;line-height:1;margin:6px 0 26px!important;white-space:nowrap}
  #termShow .ts-title b{font-weight:800;color:${M('var(--primary,#2c3e6b)','#fb8b1e')};background:linear-gradient(180deg,rgba(255,170,90,calc(var(--tp) * 1)) 0%,transparent 100%);-webkit-background-clip:text;background-clip:text}
  #termShow .ts-logo{font-style:normal;flex:none;width:1.15em;height:1.15em;display:grid;place-items:center;font-size:.42em;font-weight:800;letter-spacing:0;border-radius:calc(14px - var(--tp) * 14px);background:${M('var(--primary,#2c3e6b)','#fb8b1e')};color:${M('#fff','#000')};box-shadow:0 0 0 1px rgba(251,139,30,calc(var(--tp) * .4)),0 0 40px -6px rgba(251,139,30,calc(var(--tp) * .7))}
  #termShow .ts-logo{width:2.6em;height:2.6em}
  #termShow .ts-tw{position:relative;display:inline-block}
  #termShow .ts-gh{font-style:normal;visibility:hidden}
  #termShow .ts-ty{position:absolute;left:0;top:0;white-space:nowrap;display:inline-flex;align-items:center}
  #termShow .ts-cur{display:inline-block;width:.36em;height:.82em;margin-left:.08em;background:#fb8b1e;opacity:var(--tp);animation:tsBlink 1.1s steps(1) infinite}
  #termShow .ts-ty.typing .ts-cur{animation:none}
  @keyframes tsBlink{50%{visibility:hidden}}
  #termShow .section-header p{font-size:1.15rem!important;max-width:620px!important;line-height:1.7;word-break:keep-all;text-wrap:balance}
  #termShow .section-tag{display:block;letter-spacing:.32em!important}
  :root{--tsp:0;--tsm:calc(var(--tsp) * 100%)}
  .ticker-tape-wrap{background:color-mix(in oklab,#000 var(--tsm),#fff)!important}
  .ticker-tape-wrap tv-ticker-tape{filter:invert(var(--tsi,0)) hue-rotate(calc(var(--tsi,0) * 180deg))}
  .ticker-tape-wrap::after{content:'';position:absolute;inset:0;pointer-events:none;z-index:5;background:color-mix(in oklab,#000 var(--tsm),#fff);opacity:var(--tso,0)}
  nav{background:color-mix(in oklab,rgba(0,0,0,.96) var(--tsm),rgba(255,255,255,.96))!important;border-bottom-color:color-mix(in oklab,#262626 var(--tsm),var(--border,#e2e6f0))!important}
  nav .logo-text .brand{color:color-mix(in oklab,#fff var(--tsm),var(--primary,#2c3e6b))!important}
  nav .logo-text .sub{color:color-mix(in oklab,#9a9a9a var(--tsm),var(--text-sub,#5a6278))!important}
  nav .logo-mark{position:relative;isolation:isolate;color:color-mix(in oklab,#000 var(--tsm),#fff)!important}
  nav .logo-mark::after{content:'';position:absolute;inset:0;border-radius:inherit;background:#fb8b1e;opacity:var(--tsp);z-index:-1}
  nav .nav-links a{color:color-mix(in oklab,#bdbdbd var(--tsm),var(--text-sub,#5a6278))!important}
  nav .nav-links a:hover,nav .nav-links a.active{color:color-mix(in oklab,#fb8b1e var(--tsm),var(--primary,#2c3e6b))!important;background:color-mix(in oklab,#1a1a1a var(--tsm),var(--accent-soft,#e8edf8))!important}
  nav .admin-btn{background:color-mix(in oklab,#111 var(--tsm),#fff)!important;border-color:color-mix(in oklab,#333 var(--tsm),var(--border,#e2e6f0))!important;color:color-mix(in oklab,#d6d6d6 var(--tsm),var(--text-sub,#5a6278))!important}
  #termShow .ts-grid{display:grid;grid-template-columns:300px 1fr;gap:40px;align-items:center;margin-top:8px}
  #termShow .ts-list{display:flex;flex-direction:column;gap:4px}
  #termShow .ts-item{all:unset;box-sizing:border-box;cursor:pointer;display:block;position:relative;padding:14px 18px 16px;border-radius:calc(14px - var(--tp) * 12px);transition:background .25s,box-shadow .25s}
  #termShow .ts-item b{display:block;font-size:1.05rem;font-weight:700;color:${M('var(--primary,#2c3e6b)','#ffffff')};margin-bottom:4px}
  #termShow .ts-item span{display:block;font-size:.9rem;line-height:1.55;color:${M('var(--text-sub,#5a6278)','#9a9a9a')}}
  #termShow .ts-item i{position:absolute;left:18px;right:18px;bottom:0;height:2px;background:${M('var(--border,#e2e6f0)','#262626')};border-radius:2px;overflow:hidden}
  #termShow .ts-item i::after{content:'';position:absolute;inset:0;width:0;background:${M('var(--primary,#2c3e6b)','#fb8b1e')}}
  #termShow .ts-item.on{background:${M('#fff','#111')};box-shadow:0 1px 2px rgba(20,30,60,calc(.06 - var(--tp) * .06)),0 10px 30px -14px rgba(20,30,60,calc(.22 - var(--tp) * .22))}
  #termShow .ts-item.on::before{content:'';position:absolute;left:0;top:16px;bottom:16px;width:3px;border-radius:3px;background:${M('var(--primary,#2c3e6b)','#fb8b1e')}}
  #termShow .ts-item.on i::after{animation:tsBar 5.5s linear forwards}
  #termShow .ts-item:focus-visible{outline:2px solid var(--accent,#6b8cda);outline-offset:2px}
  @keyframes tsBar{to{width:100%}}
  #termShow .ts-win{border-radius:calc(16px - var(--tp) * 14px);overflow:hidden;background:${M('#fff','#050505')};border:1px solid ${M('var(--border,#e2e6f0)','#2a2a2a')};box-shadow:0 30px 70px -30px rgba(30,40,90,calc(.35 - var(--tp) * .2)),0 6px 16px -8px rgba(30,40,90,calc(.12 - var(--tp) * .12)),0 0 0 1px rgba(251,139,30,calc(var(--tp) * .25)),0 0 60px -10px rgba(251,139,30,calc(var(--tp) * .25))}
  #termShow .ts-bar{display:flex;align-items:center;gap:7px;padding:11px 14px;border-bottom:1px solid ${M('var(--border,#e2e6f0)','#262626')};background:${M('#f7f8fb','#141414')};font-size:.8rem;color:${M('var(--text-sub,#5a6278)','#9a9a9a')}}
  #termShow .ts-bar em{width:10px;height:10px;border-radius:50%;display:inline-block}
  #termShow .ts-bar span{margin-left:8px}
  #termShow .ts-nav{display:flex;align-items:center;gap:16px;padding:10px 16px;border-bottom:1px solid ${M('var(--border,#e2e6f0)','#262626')};font-size:.72rem;color:${M('#8a91a5','#8a8a8a')}}
  #termShow .ts-nav b{display:flex;align-items:center;gap:7px;color:${M('var(--primary,#2c3e6b)','#ffffff')};font-size:.8rem;margin-right:8px}
  #termShow .ts-nav b em{font-style:normal;width:20px;height:20px;border-radius:calc(5px - var(--tp) * 5px);background:${M('var(--primary,#2c3e6b)','#fb8b1e')};color:${M('#fff','#000')};display:grid;place-items:center;font-size:.6rem}
  #termShow .ts-nav .on{color:${M('var(--primary,#2c3e6b)','#fb8b1e')};font-weight:700;border-bottom:2px solid ${M('var(--primary,#2c3e6b)','#fb8b1e')};padding-bottom:2px}
  #termShow .ts-stage{position:relative;height:372px;background:linear-gradient(135deg,${M('#e9eefc','#000')} 0%,${M('#eef0fb','#050505')} 45%,${M('#f6ecf4','#0a0603')} 100%)}
  #termShow .ts-scr{position:absolute;inset:0;padding:16px;opacity:0;transform:translateY(8px);transition:opacity .45s,transform .45s;pointer-events:none}
  #termShow .ts-scr.on{opacity:1;transform:none}
  #termShow .ts-c{background:${M('rgba(255,255,255,.82)','#0c0c0c')};border:1px solid ${M('rgba(255,255,255,.9)','#222')};border-radius:calc(12px - var(--tp) * 12px);padding:12px 14px;box-shadow:0 8px 20px -14px rgba(30,40,90,calc(.35 - var(--tp) * .35))}
  #termShow .ts-h{font-size:.78rem;font-weight:700;color:${M('#1a1f36','#fb8b1e')};margin-bottom:10px}
  #termShow .ts-h small{font-weight:500;color:${M('#8a91a5','#8a8a8a')};margin-left:6px;font-size:.66rem}
  #termShow .up{color:${M('#c8352c','#ff5a4e')}} #termShow .dn{color:${M('#1f5fbf','#4a8af4')}}
  #termShow .ts-row{display:flex;justify-content:space-between;align-items:center;font-size:.7rem;color:${M('#3a4256','#d6d6d6')};padding:6px 0;border-bottom:1px solid ${M('rgba(30,40,90,.07)','#1c1c1c')}}
  #termShow .ts-row:last-child{border-bottom:0}
  #termShow .ts-dots{display:flex;justify-content:center;gap:6px;margin-top:16px}
  #termShow .ts-dots i{width:6px;height:6px;border-radius:3px;background:${M('#c9cfdd','#333')};transition:width .3s,background .3s}
  #termShow .ts-dots i.on{width:22px;background:${M('var(--primary,#2c3e6b)','#fb8b1e')}}
  #termShow .ts-note{text-align:center;font-size:.78rem;color:${M('#8a91a5','#777')};margin-top:14px}
  #termShow .ts-note a{color:${M('var(--primary,#2c3e6b)','#fb8b1e')};font-weight:600;text-decoration:none;margin-left:8px}
  @media (max-width:860px){ #termShow{padding:1180px 16px 120px} #termShow .ts-title{font-size:2.6rem!important;gap:12px;white-space:normal} #termShow .section-header p{font-size:1rem!important} #termShow .ts-grid{grid-template-columns:1fr} #termShow .ts-list{flex-direction:row;overflow-x:auto;gap:8px;padding-bottom:4px} #termShow .ts-item{min-width:200px} #termShow .ts-stage{height:300px} }
  @media (prefers-reduced-motion:reduce){ #termShow .ts-cur{animation:none} #termShow .ts-scr{transition:none} #termShow .ts-item.on i::after{animation:none;width:100%} }
  `;
  function bars(rows){ return rows.map(function(r){ return '<div style="display:grid;grid-template-columns:70px 1fr;align-items:center;gap:8px;margin:7px 0"><span style="font-size:.66rem;font-weight:700;color:' + M('#3a4256','#cfcfcf') + '">' + r[0] + '</span><div style="position:relative;height:9px;border-radius:9px;background:' + M('rgba(30,40,90,.08)','#1f1f1f') + '"><div style="position:absolute;left:' + r[1] + '%;width:' + r[2] + '%;top:0;bottom:0;border-radius:9px;background:linear-gradient(90deg,' + M('#5b6cf0','#c46a12') + ',' + M('#3a7bff','#fb8b1e') + ')"></div></div></div>'; }).join(''); }
  var V = {
    home: '<div style="display:grid;grid-template-columns:1.3fr 1fr;gap:12px;height:100%"><div class="ts-c"><div class="ts-h">뉴스 클리핑<small>오늘 아침</small></div>'
      + [['반도체 수출 3개월 연속 증가', '+2.1%', 'up'], ['연준 위원 "추가 인하 신중"', '-0.4%', 'dn'], ['원/달러 1,320원대 마감', '+0.3%', 'up'], ['2차전지 소재 수주 확대', '+1.8%', 'up'], ['유가 공급 우려 완화', '-1.2%', 'dn'], ['조선 수주잔고 사상 최대', '+2.6%', 'up'], ['미 국채 10년물 4.9%대', '-0.1%', 'dn'], ['AI 서버 투자 확대 전망', '+1.4%', 'up']].map(function(x){ return '<div class="ts-row"><span>' + x[0] + '</span><b class="' + x[2] + '">' + x[1] + '</b></div>'; }).join('')
      + '</div><div class="ts-c"><div class="ts-h">경제 캘린더<small>이번 주</small></div>' + [['월', 'ISM 제조업'], ['화', '소비자물가 (CPI)'], ['수', 'FOMC 의사록'], ['목', '실적 · 반도체 A사'], ['목', '수출입 동향'], ['금', '고용 보고서'], ['금', '실적 · 플랫폼 B사']].map(function(x){ return '<div class="ts-row"><span><b style="color:' + M('#2c3e6b','#fb8b1e') + ';margin-right:8px">' + x[0] + '</b>' + x[1] + '</span></div>'; }).join('') + '</div></div>',
    map: '<div class="ts-c" style="height:100%;box-sizing:border-box"><div class="ts-h">업종 지도<small>시가총액 · 등락률</small></div><div style="display:grid;grid-template-columns:repeat(6,1fr);grid-auto-rows:44px;gap:3px">'
      + [['반도체', 3, 2, '#c8352c', '+2.4', '#b3241f'], ['인터넷', 2, 1, '#e06a5e', '+0.9', '#8f2a24'], ['자동차', 1, 1, '#f0a39b', '+0.3', '#5e1f1b'], ['은행', 2, 1, '#8fb0e6', '-0.4', '#1d3f78'], ['바이오', 1, 1, '#4f7fd0', '-1.1', '#2a5fc0'], ['2차전지', 1, 2, '#d24a3f', '+1.7', '#a02620'], ['조선', 1, 1, '#e88a80', '+0.6', '#7a241f'], ['화학', 1, 1, '#a9c1ea', '-0.2', '#18325e'], ['유통', 1, 1, '#2d5fb5', '-1.6', '#2f6fd6'], ['통신', 1, 1, '#c3d3ef', '-0.1', '#142846'], ['게임', 1, 1, '#ecb3ab', '+0.2', '#4e1c18']].map(function(x){ return '<div style="grid-column:span ' + x[1] + ';grid-row:span ' + x[2] + ';background:' + M(x[3], x[5]) + ';border-radius:calc(5px - var(--tp) * 5px);color:#fff;font-size:.66rem;font-weight:700;padding:6px 7px;display:flex;flex-direction:column;justify-content:space-between"><span>' + x[0] + '</span><span>' + x[4] + '%</span></div>'; }).join('') + '</div></div>',
    val: '<div style="display:grid;grid-template-columns:1.3fr 1fr;gap:12px"><div class="ts-c"><div class="ts-h">풋볼 필드<small>방법별 적정주가 범위 (예시)</small></div><div style="position:relative">' + bars([['PER', 30, 38], ['PBR', 18, 40], ['EV/EBITDA', 12, 40], ['컨센서스', 23, 28]]) + '<div style="position:absolute;left:calc(70px + 8px + (100% - 78px) * .48);top:-4px;bottom:-4px;border-left:1.5px dashed ' + M('#c8352c','#ff5a4e') + '"></div></div></div>'
      + '<div class="ts-c"><div class="ts-h">시총 대비 지표<small>최근 4분기 · 컨센서스</small></div>' + [['PER', '22.0배', '19.1배'], ['PSR', '17.6배', '6.9배'], ['PBR', '27.8배', '14.6배'], ['EV/EBITDA', '23.1배', '8.7배'], ['P/FCF', '16.9배', '15.1배']].map(function(x){ return '<div class="ts-row"><span>' + x[0] + '</span><b>' + x[1] + '</b><b style="color:' + M('#1f5fbf','#4a8af4') + '">' + x[2] + '</b></div>'; }).join('') + '</div></div>'
      + '<div class="ts-c" style="margin-top:12px"><div class="ts-h">PER 추이<small>최근 5년 · 예시</small></div><div style="display:flex;align-items:flex-end;gap:16px;height:54px;padding:0 6px">' + [[62, M('#a9c7ff','#4a4a4a')], [78, M('#a9c7ff','#4a4a4a')], [55, M('#a9c7ff','#4a4a4a')], [90, M('#3a7bff','#fb8b1e')], [70, M('#3a7bff','#fb8b1e')]].map(function(x){ return '<div style="flex:1;height:' + x[0] + '%;background:' + x[1] + ';border-radius:6px"></div>'; }).join('') + '</div></div>',
    board: '<div style="display:grid;grid-template-columns:1.2fr 1fr;gap:12px;height:100%"><div class="ts-c" style="background:' + M('#0b0d14','#0a0a0a') + ';border-color:' + M('#1c2030','#222') + '"><div class="ts-h" style="color:#e8ecf4">시장 시세</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">'
      + [['S&P 500', '7,676', '+0.70', 'up'], ['나스닥', '26,169', '+0.82', 'up'], ['코스피', '5,693', '+4.09', 'up'], ['VIX', '18.39', '-5.45', 'dn'], ['원/달러', '1,324.8', '-0.03', 'dn'], ['비트코인', '80,214', '+0.26', 'up'], ['금', '2,684', '+0.41', 'up'], ['미 10년물', '4.99%', '-0.04', 'dn']].map(function(x){ return '<div style="background:' + M('#141826','#151515') + ';border-radius:calc(8px - var(--tp) * 8px);padding:5px 9px"><div style="font-size:.6rem;color:#8a91a5">' + x[0] + '</div><div style="font-size:.85rem;font-weight:700;color:#f2f4f8;font-family:ui-monospace,Menlo,monospace">' + x[1] + '</div><div style="font-size:.62rem;font-weight:700;color:' + (x[3] === 'up' ? '#ff6b5e' : '#6ea8ff') + '">' + x[2] + '%</div></div>'; }).join('') + '</div></div>'
      + '<div class="ts-c"><div class="ts-h">팀 대회 순위<small>예시</small></div>' + [['1위', 'A팀', '+6.2%', 'up'], ['2위', 'B팀', '+3.4%', 'up'], ['3위', 'C팀', '+0.9%', 'up'], ['4위', 'D팀', '-2.1%', 'dn'], ['5위', 'E팀', '-3.0%', 'dn'], ['6위', 'F팀', '-4.4%', 'dn']].map(function(x){ return '<div class="ts-row"><span><b style="color:' + M('#2c3e6b','#fb8b1e') + ';margin-right:10px">' + x[0] + '</b>' + x[1] + '</span><b class="' + x[3] + '">' + x[2] + '</b></div>'; }).join('') + '</div></div>',
    fin: '<div class="ts-c" style="height:100%;box-sizing:border-box"><div class="ts-h">손익계산서<small>분기 · 단위 억 원 (예시)</small></div><div style="display:grid;grid-template-columns:1.3fr repeat(5,1fr) 1.2fr;font-size:.68rem;color:' + M('#3a4256','#d6d6d6') + '">'
      + ['항목', '24.4Q', '25.1Q', '25.2Q', '25.3Q', '25.4Q', '추이'].map(function(h){ return '<b style="padding:6px 4px;border-bottom:1px solid ' + M('rgba(30,40,90,.15)','#2a2a2a') + ';color:' + M('#5a6278','#9a9a9a') + '">' + h + '</b>'; }).join('')
      + [['매출', [612, 640, 668, 702, 745]], ['영업이익', [61, 66, 71, 79, 88]], ['순이익', [44, 49, 52, 60, 66]], ['영업이익률', [10.0, 10.3, 10.6, 11.3, 11.8]], ['EPS (원)', [1210, 1340, 1420, 1630, 1790]], ['영업현금흐름', [82, 75, 90, 97, 104]]].map(function(r){ var mx = Math.max.apply(null, r[1]); return '<span style="padding:9px 4px;border-bottom:1px solid ' + M('rgba(30,40,90,.07)','#1a1a1a') + ';font-weight:700">' + r[0] + '</span>' + r[1].map(function(v){ return '<span style="padding:9px 4px;border-bottom:1px solid ' + M('rgba(30,40,90,.07)','#1a1a1a') + ';font-variant-numeric:tabular-nums">' + v.toLocaleString() + (r[0] === '영업이익률' ? '%' : '') + '</span>'; }).join('') + '<span style="padding:6px 4px;border-bottom:1px solid ' + M('rgba(30,40,90,.07)','#1a1a1a') + ';display:flex;align-items:flex-end;gap:3px;height:22px">' + r[1].map(function(v, i){ return '<i style="flex:1;height:' + Math.max(3, Math.round(v / mx * 18)) + 'px;border-radius:2px;background:' + (i === 4 ? M('#2c3e6b','#fb8b1e') : M('#b9c4e0','#4a4a4a')) + '"></i>'; }).join('') + '</span>'; }).join('') + '</div></div>'
  };
  function mount(){
    var news = document.getElementById('news'); if (!news || document.getElementById('termShow')) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var sec = document.createElement('section'); sec.id = 'termShow';
    sec.innerHTML = '<div class="ts-wrap"><div class="section-header"><div class="section-tag">Members only</div><h2 class="ts-title"><span>SAFE <b class="ts-tw"><i class="ts-gh">Terminal</i><span class="ts-ty"><span class="ts-tt">Terminal</span><i class="ts-cur"></i></span></b></span></h2><p>학회원 전용 금융 데이터 · 리서치 플랫폼. 시장부터 기업 분석, 모의투자까지 한 곳에서.</p></div>'
      + '<div class="ts-grid"><div class="ts-list" role="tablist">' + S.map(function(x, i){ return '<button type="button" class="ts-item" role="tab" data-i="' + i + '"><b>' + x.t + '</b><span>' + x.d + '</span><i></i></button>'; }).join('') + '</div>'
      + '<div><div class="ts-win" aria-label="SAFE Terminal 예시 화면"><div class="ts-bar"><em style="background:#ff5f57"></em><em style="background:#febc2e"></em><em style="background:#28c840"></em><span>SAFE Terminal</span></div>'
      + '<div class="ts-nav"><b><em>SF</em>SAFE Terminal</b>' + S.map(function(x, i){ return '<span data-n="' + i + '">' + x.t.split(' ·')[0] + '</span>'; }).join('') + '</div>'
      + '<div class="ts-stage">' + S.map(function(x, i){ return '<div class="ts-scr" data-s="' + i + '">' + V[x.v] + '</div>'; }).join('') + '</div></div>'
      + '<div class="ts-dots">' + S.map(function(){ return '<i></i>'; }).join('') + '</div><p class="ts-note">화면은 예시이며 실제 데이터와 다를 수 있습니다.</p></div></div></div>';
    news.parentNode.insertBefore(sec, news.nextSibling);
    var cur = 0, tm = 0, items = sec.querySelectorAll('.ts-item'), scr = sec.querySelectorAll('.ts-scr'), dots = sec.querySelectorAll('.ts-dots i'), navs = sec.querySelectorAll('.ts-nav span');
    var go = function(i){ cur = (i + S.length) % S.length;
      [items, scr, dots, navs].forEach(function(L){ Array.prototype.forEach.call(L, function(e, k){ e.classList.toggle('on', k === cur); }); });
      Array.prototype.forEach.call(items, function(e, k){ e.setAttribute('aria-selected', k === cur ? 'true' : 'false'); var b = e.querySelector('i'); if (b && k === cur){ b.style.display = 'none'; void b.offsetWidth; b.style.display = ''; } });
      clearTimeout(tm); tm = setTimeout(function(){ go(cur + 1); }, 5500); };
    Array.prototype.forEach.call(items, function(e){ e.addEventListener('click', function(){ go(+e.getAttribute('data-i')); }); });
    var vis = true; try { new IntersectionObserver(function(en){ vis = en[0].isIntersecting; if (!vis) clearTimeout(tm); else go(cur); }).observe(sec); } catch(e){}
    go(0);
    /* 스크롤 셰이딩: 이 구간이 화면에 들어올수록 검게, 지나가면 다시 원래대로 */
    var bgOf = function(el){ while (el){ var c = getComputedStyle(el).backgroundColor; if (c && c !== 'transparent' && !/rgba\(\d+, \d+, \d+, 0\)/.test(c)) return c; el = el.parentElement; } return ''; };
    var edge = function(){ var a = bgOf(sec.previousElementSibling) || bgOf(sec.parentElement), b = bgOf(sec.nextElementSibling) || bgOf(sec.parentElement); if (a) sec.style.setProperty('--tsA', a); if (b) sec.style.setProperty('--tsB', b); };
    var clamp = function(v){ return v < 0 ? 0 : v > 1 ? 1 : v; }, last = -1, raf = 0;
    var upd = function(){ raf = 0; var r = sec.getBoundingClientRect(), vh = window.innerHeight || 800;
      var t = clamp((vh - r.top) / (vh * 1.15)); t = t * t * (3 - 2 * t); t = Math.round(t * 1000) / 1000;
      if (t !== last){ last = t; sec.style.setProperty('--tp', t); }
      /* 상단 바: 바로 아래 배경이 검게 바뀐 만큼만 */
      var nv = document.querySelector('nav'), nb = nv ? nv.getBoundingClientRect().bottom : 0, x = clamp((nb - r.top) / 1100), e = (.5 - .5 * Math.cos(Math.PI * x)) * t, R2 = document.documentElement.style;
      e = Math.round(e * 1000) / 1000; R2.setProperty('--tsp', e); R2.setProperty('--tsi', e >= .5 ? 1 : 0); R2.setProperty('--tso', (1 - Math.abs(2 * e - 1)).toFixed(3));
      /* 제목 'Terminal' 타이핑 */
      if (t >= .85 && !TY.on && !TY.done) typeIt(); else if (t < .15 && (TY.done || TY.on)) typeReset(); };
    var TY = { on: 0, done: 0, tm: 0 }, tt = sec.querySelector('.ts-tt'), ty = sec.querySelector('.ts-ty'), WORD = 'Terminal';
    var RM = false; try { RM = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch(e){}
    function typeReset(){ clearTimeout(TY.tm); TY.on = 0; TY.done = 0; if (tt) tt.textContent = ''; }
    function typeIt(){ if (!tt) return; if (RM){ tt.textContent = WORD; TY.done = 1; return; } TY.on = 1; var k = 0; tt.textContent = ''; ty.classList.add('typing');
      var step = function(){ k++; tt.textContent = WORD.slice(0, k); if (k < WORD.length) TY.tm = setTimeout(step, 120 + Math.random() * 60); else { TY.on = 0; TY.done = 1; ty.classList.remove('typing'); } };
      TY.tm = setTimeout(step, 350); }
    if (tt) tt.textContent = '';
    edge(); upd();
    window.addEventListener('scroll', function(){ if (!raf) raf = requestAnimationFrame(upd); }, { passive: true });
    window.addEventListener('resize', function(){ edge(); upd(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
