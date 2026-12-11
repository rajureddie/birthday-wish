import React, {useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';

const timestamp = seconds => '0:' + String(Math.floor(seconds || 0)).padStart(2,'0');

function BirthdayRecord() {
  const audio = useRef(null);
  const note = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState('');
  async function toggle() {
    const player = audio.current;
    if (!player.paused) { player.pause(); return; }
    try {
      setError('');
      if (player.ended) player.currentTime = 0;
      await player.play();
    } catch { setError('The record could not play. You can still open your birthday note.'); }
  }
  return <main>
    <header><strong>✺ &nbsp; Birthday Press</strong><span>Raju’s record collection</span></header>
    <div className="stage">
      <section className="intro"><small>PERSONALLY PRESSED FOR YOU</small>
        <h1>Happy <br/>birthday,<br/><em>Roshini.</em></h1>
        <p>A birthday wish you can put on repeat.<br/>I made this little record just for you.</p>
        <button className="primary" onClick={toggle}>{playing ? 'Ⅱ　Pause the record' : '▶　Play your record'}</button>
        <button className="notes" onClick={()=>note.current.showModal()}>Read my note ↗</button>
      </section>
      <section className={'player '+(playing?'playing':'')} aria-label="Birthday record player">
        <div className="plinth"><div className="screws" aria-hidden="true"></div>
          <button className="disc" onClick={toggle} aria-label={playing?'Pause music':'Play music'}><span className="label">✳<b>ROSHINI</b><i>Birthday pressing</i></span></button>
          <div className="arm" aria-hidden="true"><i></i></div>
          <span className="brand">Birthday Press</span><span className="vents" aria-hidden="true"></span>
        </div>
        <div className="track"><div><small>ORIGINAL RECORDING</small><h2>A wish for Roshini</h2></div><span className="levels" aria-hidden="true">▂▅▇▃▆▂</span></div>
        <input type="range" aria-label="Track position" min="0" max={duration || 1} step=".1" value={time} onChange={event=>{ if(duration) {audio.current.currentTime=Number(event.target.value);setTime(Number(event.target.value));} }}/>
        <div className="times"><span>{timestamp(time)}</span><span>{timestamp(duration)}</span></div>
        {error && <p role="alert">{error}</p>}
      </section>
    </div><footer><span>Made for Roshini</span><span>With love from your friend, Raju</span></footer>
    <audio ref={audio} src={import.meta.env.BASE_URL+'birthday.wav'} preload="metadata"
      onLoadedMetadata={e=>setDuration(e.currentTarget.duration)} onTimeUpdate={e=>setTime(e.currentTarget.currentTime)}
      onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onEnded={()=>setPlaying(false)} />
    <dialog ref={note} aria-labelledby="letter-title"><button className="close" aria-label="Close birthday note" onClick={()=>note.current.close()}>×</button>
      <small>LINER NOTES</small><h2 id="letter-title">Dear Roshini,</h2>
      <p>If I could put a whole birthday on a record, I’d keep the sound of everyone singing a little out of tune, the laugh just before you blow out the candles, and the moment someone asks for another slice.</p>
      <p>I hope today gives you all three. I’m really glad we’re friends.</p><p className="sign">Happy birthday,<br/>Raju</p>
    </dialog>
  </main>;
}
createRoot(document.getElementById('root')).render(<BirthdayRecord/>);

