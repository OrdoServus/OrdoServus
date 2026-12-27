import {useState, type ReactNode} from 'react';
import clsx from 'clsx';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

const scenes = [
  {img: '/img/10.svg', text: 'Grüss dich! Schön, dass du da bist.'},
  {img: '/img/01.svg', text: 'Schreib deine Gedanken in Notizen auf.'},
  {img: '/img/11.svg', text: 'Und behalte deine Termine im Blick.'},
];

function Scene({img, text, index}: {img: string; text: string; index: number}) {
  const delay = {animationDelay: `${index * 5}s`};
  return (
    <div className={styles.scene} style={delay}>
      <p className={styles.bubble} style={delay}>{text}</p>
      <img className={styles.mascot} style={delay} src={useBaseUrl(img)} alt="" />
    </div>
  );
}

export default function MascotShow(): ReactNode {
  const [paused, setPaused] = useState(false);
  return (
    <div className={clsx(styles.stage, paused && styles.paused)}>
      {scenes.map((scene, index) => (
        <Scene key={scene.img} index={index} {...scene} />
      ))}
      <button type="button" className={styles.toggle} onClick={() => setPaused(!paused)}>
        {paused ? '▶ Abspielen' : '⏸ Anhalten'}
      </button>
    </div>
  );
}
