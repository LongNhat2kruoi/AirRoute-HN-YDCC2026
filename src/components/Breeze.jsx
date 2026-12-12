import { useEffect, useRef } from 'react';
import './Breeze.css';

const buildings = [32, 45, 24, 51, 43, 74, 34, 55, 23, 40, 26, 32, 56, 31, 24, 41];

function Skyline() {
  return (
    <svg className="skyline" viewBox="0 0 1440 160" preserveAspectRatio="none">
      <path fill="#b6e4d5" d="M0 105Q140 24 289 87T550 85T832 92T1120 72T1440 88V160H0Z" />
      <g fill="#97d5c6">
        {Array.from({length: 64}, (_, i) => {
          const h = buildings[i % buildings.length];
          return <rect key={i} x={i*23} y={137-h} width={17+i%9} height={h} />;
        })}
        <path d="M108 130V34L137 25V130M116 32V21H130V31M1088 140V49H1113V140M1091 49V41H1110V49M1195 138V29L1216 38V138" />
      </g>
      <g fill="#68baa6">
        {Array.from({length: 83}, (_,i) => <circle key={i} cx={i*18} cy={138-i%5} r={10+(i*7)%13} />)}
      </g>
      <g stroke="#449e89" fill="none">
        {[275,431].map(x => (
          <g key={x} transform={`translate(${x} 0)`}>
            <path d="M-16 142L0 36L16 142" strokeWidth="5"/>
            {[0,1,2,3,4].map(i => <path key={i} d={`M${-77+i*12} 116L0 ${39+i*8}L${77-i*12} 116`} strokeWidth="1.5"/>)}
          </g>
        ))}
        <path d="M0 117H558" strokeWidth="6"/>
        <path d="M86 117V142M177 117V142M353 117V142M533 117V142" strokeWidth="7"/>
      </g>
      <path d="M0 138Q560 125 790 136T1440 126V160H0Z" fill="#8cd4c4" />
      <g transform="translate(670 0)" fill="#328e77">
        <path d="M-92 141Q-73 126 -42 131L-39 124H39L42 131Q73 126 92 141Z" />
        {[0,1,2].map(i => (
          <g key={i} transform={`translate(0 ${105-i*24}) scale(${1-i*.16} 1)`}>
            <path d="M-36 21V0H36V21ZM-42 -6Q-34 -1 -29 -6L-24 -9H24L29 -6Q34 -1 42 -6L36 1H-36Z"/>
            {[-21,0,21].map(x => <path key={x} transform={`translate(${x} 0)`} d="M-5 20V10A5 5 0 0 1 5 10V20Z" fill="#d3f2e4"/>)}
          </g>
        ))}
        <path d="M-23 50L-13 43L-10 38H10L13 43L23 50ZM-4 38L0 26L4 38Z"/>
      </g>
      <path className="ripples" d="M10 148h300m20 3h45m180 1h67m40 -5h53m-27 7h70m170 -7h335" stroke="white" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function Wind() {
  return (
    <svg className="wind" viewBox="0 0 1440 540" preserveAspectRatio="none" fill="none">
      {[0,1,2,3,4,5,6].map(i => (
        <path key={i} d={`M-40 ${300+i*22} C210 ${455+i*16} 376 ${540-i*10} 615 ${245+i*19} S970 ${-82+i*25} 1510 ${170+i*31}`} />
      ))}
      <path className="gust" d="M-40 344C210 487 376 520 615 283S970 -32 1510 232" />
      <path className="gust" d="M-40 410C210 535 376 490 615 340S970 43 1510 325" />
    </svg>
  );
}

export default function Breeze({ panorama = false }) {
  const layer = useRef(null);
  useEffect(() => {
    const node = layer.current;
    let visible = false;
    const sync = () => node.classList.toggle('in-view', visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(node);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  return (
    <div aria-hidden="true" ref={layer} className={panorama ? 'breeze panorama' : 'breeze miniature'}>
      <Wind />
      <Skyline />
      {!panorama && (
        <svg className="air-path" viewBox="0 0 400 140" fill="none">
          <path d="M45 107 C103 107 90 40 157 56 S243 148 340 64" stroke="#47a787" strokeWidth="3" strokeDasharray="6 6" />
          <circle cx="45" cy="107" r="10" stroke="#108862" strokeWidth="5" fill="white" />
          <circle cx="190" cy="70" r="5" fill="#108862" />
          <path d="M340 64Q317 42 317 30A23 23 0 0 1 363 30Q363 42 340 64" fill="#108862" />
          <circle cx="340" cy="30" r="9" fill="white" />
        </svg>
      )}
      {[[4,18],[29,6],[46,72],[51,16],[76,8],[97,60],[17,81],[91,88]].map(([x,y],i) => (
        <i key={x} style={{left:x+'%',top:y+'%',animationDelay:-i*2.7+'s',animationDuration:12+i%4*3+'s'}} />
      ))}
    </div>
  );
}
