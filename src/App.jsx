import { useState } from 'react';
import { ArrowUpRight, BrainCircuit, Check, ChevronRight, Clock3, Database, Github, Menu, Pause, Play, Route, ShieldCheck, TrendingDown, Wind, X } from 'lucide-react';
import { PageNav, DemoButton } from './components/Lucian';
import Breeze from './components/Breeze';
import RouteDemo from './components/RouteDemo';
import Architecture from './components/Architecture';
import Roadmap from './components/Roadmap';
import HanoiMap from './components/HanoiMap';
import { AirRouteLogo } from './components/Ui';
import { COMMUTES } from './data/mockData';

const navigation = [
  { id: 'demo', label: 'Tổng quan', number: '01' },
  { id: 'kien-truc', label: 'Kiến trúc AI', number: '02' },
  { id: 'lo-trinh', label: 'Lộ trình 36h', number: '03' },
];

function App() {
  const [activeTab, setActiveTab] = useState('demo');
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const motionLabel = paused ? 'Bật chuyển động nền' : 'Tạm dừng chuyển động nền';
  const [mobileMenu, setMobileMenu] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);

  function navigate(id) {
    const index = tab => navigation.findIndex(item => item.id === tab);
    if (id !== activeTab) setDirection(index(id) > index(activeTab) ? 1 : -1);
    setActiveTab(id);
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: id === activeTab ? 'auto' : 'instant' });
  }

  function openDemo() {
    setDirection(-1);
    setActiveTab('demo');
    setMobileMenu(false);
    requestAnimationFrame(() => document.getElementById('demo')?.scrollIntoView());
  }

  return (
    <div className="app-shell" data-paused={paused}>
      <a className="skip-link" href="#main-content">Chuyển đến nội dung chính</a>
      <header className="site-header"><div className="site-container header-inner"><button className="brand" onClick={() => navigate('demo')} aria-label="AirRoute HN — Về trang chủ"><AirRouteLogo /><span><strong>AirRoute <span>HN</span></strong></span></button>
        <PageNav items={navigation} active={activeTab} direction={direction} onChange={navigate} />
        <div className="header-actions">
          <button className="motion-toggle" onClick={() => setPaused(value => !value)} aria-label={motionLabel} title={motionLabel}>
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>
          <a className="github-link" href="https://github.com/LongNhat2kruoi/AirRoute-HN-YDCC2026" target="_blank" rel="noreferrer" aria-label="Xem mã nguồn trên GitHub"><Github size={18} /><span>Mã nguồn</span></a><button className="header-demo-button" onClick={openDemo}>Thử ngay<ArrowUpRight size={16} /></button><button className="mobile-menu-button" onClick={() => setMobileMenu((value) => !value)} aria-label={mobileMenu ? 'Đóng menu' : 'Mở menu'} aria-expanded={mobileMenu} aria-controls="mobile-navigation">{mobileMenu ? <X size={23} /> : <Menu size={23} />}</button></div></div>{mobileMenu && <nav className="mobile-nav" id="mobile-navigation" aria-label="Điều hướng di động">{navigation.map((item) => <button key={item.id} className={activeTab === item.id ? 'is-active' : ''} onClick={() => navigate(item.id)}><span>{item.number}</span>{item.label}<ChevronRight size={18} /></button>)}<a href="https://github.com/LongNhat2kruoi/AirRoute-HN-YDCC2026" target="_blank" rel="noreferrer"><Github size={17} />Xem mã nguồn trên GitHub<ArrowUpRight size={16} /></a></nav>}</header>

      <main id="main-content" style={{ '--direction': direction }}>
        {activeTab === 'demo' && <>
          <section className="overview">
            <div className="sky">
              <Breeze panorama />
              <div className="site-container overview-grid">
              <div className="intro">
                <div className="eyebrow"><Wind size={18} /> Urban Air-chitects <span /> YDCC 2026</div>
                <h1>Đổi đường một chút.<br /><span>Dễ thở hơn nhiều.</span></h1>
                <p>AirRoute HN dùng AI để gợi ý lộ trình ít bụi mịn hơn tại Hà Nội. So sánh thời gian di chuyển và mức phơi nhiễm PM2.5 trước khi bạn lên đường.</p>
                <div className="intro-actions">
                  <DemoButton onClick={openDemo} />
                  <button className="secondary-button" onClick={() => navigate('kien-truc')}><BrainCircuit size={18} /> Cách AI hoạt động</button>
                </div>
                <div className="trust"><ShieldCheck size={16} /> Không cần đăng nhập <span /> <Database size={15} /> Dữ liệu mô phỏng</div>
              </div>
              <div className="preview">
                <HanoiMap commute={COMMUTES[0]} timeIndex={0} selectedRoute="clean" hero />
                <div className="preview-key">
                  <span><i />AirRoute AI</span><span><i />Tuyến nhanh nhất</span>
                  <span><Clock3 size={15} />07:00</span>
                </div>
              </div>
            </div>
            </div>
            <div className="site-container highlights">
              <div><TrendingDown /><div><strong>32%</strong><p>Mục tiêu giảm phơi nhiễm PM2.5</p></div></div>
              <div><Clock3 /><div><strong>6 giờ</strong><p>Dự báo chất lượng không khí</p></div></div>
              <div><Route /><div><strong>2 tuyến</strong><p>So sánh cho mỗi hành trình</p></div></div>
            </div>
          </section>
          <RouteDemo />
        </>}
        {activeTab === 'kien-truc' && <Architecture />}
        {activeTab === 'lo-trinh' && <Roadmap />}
      </main>

      <footer className="site-footer"><div className="site-container footer-top"><div className="footer-brand"><div className="footer-brand__title"><AirRouteLogo size={40} /><span>AirRoute HN</span></div><p>Vì mỗi người di chuyển đều xứng đáng<br />có một hành trình dễ thở hơn.</p><span className="footer-location">Thiết kế cho Hà Nội, Việt Nam</span></div><div className="footer-nav"><h3>Khám phá</h3>{navigation.map((item) => <button key={item.id} onClick={() => navigate(item.id)}>{item.label}<ArrowUpRight size={13} /></button>)}<a href="https://github.com/LongNhat2kruoi/AirRoute-HN-YDCC2026" target="_blank" rel="noreferrer">Mã nguồn GitHub<Github size={13} /></a></div><div className="footer-challenge"><span className="footer-challenge__badge">YDCC 2026</span><h3>Youth Digital Citizen Challenge</h3><p>Chủ đề: Urban Air-chitects — Designing Healthier Air for Cities.</p><span>Một sáng kiến hướng đến<br />UNDP SDG 3 · SDG 11 · SDG 13</span></div></div><div className="site-container footer-bottom"><span>© 2026 AirRoute HN · Concept & Mock-up Showcase</span><button onClick={() => setInfoOpen(true)}>Về dữ liệu bản mẫu<ArrowUpRight size={13} /></button><span>Được xây dựng với sự quan tâm đến từng hơi thở.</span></div></footer>

      {infoOpen && <div className="modal-backdrop" onClick={() => setInfoOpen(false)}><section className="info-modal" role="dialog" aria-modal="true" aria-labelledby="info-modal-title" onClick={(event) => event.stopPropagation()}><button className="icon-button info-modal__close" onClick={() => setInfoOpen(false)} aria-label="Đóng thông tin dữ liệu" autoFocus><X size={20} /></button><span className="info-modal__icon"><Database size={25} /></span><h2 id="info-modal-title">Đây là một Concept Prototype</h2><p>Toàn bộ AQI, PM2.5, thời gian di chuyển, thời tiết và kết quả sức khỏe trong ứng dụng là <strong>dữ liệu mô phỏng minh họa</strong>, không phải số liệu trực tiếp hoặc dự báo từ mô hình AI đã huấn luyện.</p><ul><li><Check size={16} />Ứng dụng chạy hoàn toàn trên trình duyệt, không cần backend hoặc API key.</li><li><Check size={16} />Không thu thập vị trí, tài khoản hoặc thông tin cá nhân.</li><li><Check size={16} />Chỉ số giảm phơi nhiễm là ước tính mô phỏng, không phải kết quả thử nghiệm lâm sàng.</li></ul><p>Kiến trúc AI và lộ trình 36 giờ mô tả hướng triển khai dự kiến cho YDCC 2026.</p><button className="primary-button" onClick={() => setInfoOpen(false)}>Tôi đã hiểu<Check size={17} /></button></section></div>}
    </div>
  );
}

export default App;
