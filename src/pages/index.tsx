import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';
import MascotShow from '@site/src/components/MascotShow';

import styles from './index.module.css';

export default function Home(): ReactNode {
  return (
    <Layout description="Open-Source-Software für die Vorbereitung liturgischer Feiern.">
      <header className={clsx('hero hero--primary', styles.heroBanner)}>
        <div className="container">
          <Heading as="h1" className="hero__title">
            Dein digitaler Dienst am Altar &amp; Schreibtisch
          </Heading>
          <p className="hero__subtitle">
            OrdoServus ist eine Desktop-Software in Entwicklung, die dich als Pfarrer, Diakon oder liturgischen Dienst
            bei der Vorbereitung deiner liturgischen Feier unterstützt. Deine Daten bleiben dabei auf deinem Computer.
          </p>
          <div className={styles.buttons}>
            <Link className="button button--secondary button--lg" to="/downloads">
              Stand der Downloads
            </Link>
          </div>
          <MascotShow />
        </div>
      </header>
      <main>
        <HomepageFeatures />
        <section className="container margin-bottom--xl text--center">
          <Heading as="h2">Die Vision</Heading>
          <p>
            OrdoServus entstand aus unserer Idee, moderne Technik mit den Anforderungen deines kirchlichen Alltags
            zu verbinden. Es ist ein Open-Source-Projekt, das einfach, schnell und unabhängig funktionieren soll.
            Wir glauben daran, dass Technologie deine Seelsorge unterstützen kann, ohne Kompromisse bei Datenschutz
            und Benutzerfreundlichkeit einzugehen.
          </p>
        </section>
      </main>
    </Layout>
  );
}
