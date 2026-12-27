import type {ReactNode} from 'react';
import clsx from 'clsx';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  Svg?: React.ComponentType<React.ComponentProps<'svg'>>;
  imgSrc?: string;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Liturgische Vorlagen',
    imgSrc: '/img/10.svg',
    description: <>Ein fertiger Ablauf zum Ausfüllen für deine Gottesdienste. Kein leeres Blatt mehr bei der Vorbereitung.</>,
  },
  {
    title: 'Flexibles Notizbuch',
    imgSrc: '/img/01.svg',
    description: <>Einfache Organisation wie in OneNote. Für Katechese, Predigtideen und Gremienarbeit.</>,
  },
  {
    title: 'Kalender',
    imgSrc: '/img/11.svg',
    description: <>Plane deine Andachten und verliere den Überblick nicht.</>,
  },
];

function Feature({title, Svg, imgSrc, description}: FeatureItem) {
  const imgUrl = useBaseUrl(imgSrc);
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        {imgSrc ? (
          <img src={imgUrl} alt={title} className={styles.featureSvg} />
        ) : (
          Svg && <Svg className={styles.featureSvg} role="img" />
        )}
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}