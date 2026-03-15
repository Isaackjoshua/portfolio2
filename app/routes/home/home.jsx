import tbTexture from '~/assets/projects/tuberculosis-detection.svg';
import cvdTexture from '~/assets/projects/cvd-risk.svg';
import escrowTexture from '~/assets/projects/mobile-money-escrow.svg';
import { Button } from '~/components/button';
import { Footer } from '~/components/footer';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { baseMeta } from '~/utils/meta';
import { Intro } from './intro';
import { Profile } from './profile';
import { ProjectSummary } from './project-summary';
import { useEffect, useRef, useState } from 'react';
import config from '~/config.json';
import styles from './home.module.css';

// Prefetch draco decoader wasm
export const links = () => {
  return [
    {
      rel: 'prefetch',
      href: '/draco/draco_wasm_wrapper.js',
      as: 'script',
      type: 'text/javascript',
      importance: 'low',
    },
    {
      rel: 'prefetch',
      href: '/draco/draco_decoder.wasm',
      as: 'fetch',
      type: 'application/wasm',
      importance: 'low',
    },
  ];
};

export const meta = () => {
  return baseMeta({
    title: 'AI & Machine Learning Developer',
    description: `Portfolio of ${config.name} — focused on AI, Machine Learning, and Backend Systems.`,
  });
};

export const Home = () => {
  const [visibleSections, setVisibleSections] = useState([]);
  const [scrollIndicatorHidden, setScrollIndicatorHidden] = useState(false);
  const intro = useRef();
  const projectOne = useRef();
  const projectTwo = useRef();
  const projectThree = useRef();
  const details = useRef();

  useEffect(() => {
    const sections = [intro, projectOne, projectTwo, projectThree, details];

    const sectionObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const section = entry.target;
            observer.unobserve(section);
            if (visibleSections.includes(section)) return;
            setVisibleSections(prevSections => [...prevSections, section]);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
    );

    const indicatorObserver = new IntersectionObserver(
      ([entry]) => {
        setScrollIndicatorHidden(!entry.isIntersecting);
      },
      { rootMargin: '-100% 0px 0px 0px' }
    );

    sections.forEach(section => {
      sectionObserver.observe(section.current);
    });

    indicatorObserver.observe(intro.current);

    return () => {
      sectionObserver.disconnect();
      indicatorObserver.disconnect();
    };
  }, [visibleSections]);

  return (
    <div className={styles.home}>
      <Intro
        id="intro"
        sectionRef={intro}
        scrollIndicatorHidden={scrollIndicatorHidden}
      />
      <Section className={styles.projectsNote} as="section" aria-label="Projects intro">
        <Text className={styles.projectsNoteText} size="l" as="p">
          Below are a few chosen projects. If you’d like to see more, visit my GitHub for
          additional work and experiments.
        </Text>
        <Button
          secondary
          icon="github"
          iconHoverShift
          className={styles.projectsNoteButton}
          href={config.github}
        >
          More on GitHub
        </Button>
      </Section>
      <ProjectSummary
        id="project-1"
        sectionRef={projectOne}
        visible={visibleSections.includes(projectOne.current)}
        index={1}
        title="Tuberculosis Detection CNN"
        description="A TensorFlow/Keras CNN that detects Tuberculosis from medical imaging, with ROC-AUC evaluation, bias analysis, and Grad-CAM explainability."
        tech={['Python', 'TensorFlow', 'Keras', 'NumPy']}
        links={[
          { label: 'View project', href: '/projects/tuberculosis-detection-cnn', iconEnd: 'arrow-right' },
          { label: 'GitHub', href: 'https://github.com/Isaackjoshua/TB-Classifier', icon: 'github', secondary: true },
        ]}
        model={{
          type: 'laptop',
          alt: 'Tuberculosis Detection CNN project preview',
          textures: [
            {
              srcSet: `${tbTexture} 1600w`,
              placeholder: tbTexture,
            },
          ],
        }}
      />
      <ProjectSummary
        id="project-2"
        alternate
        sectionRef={projectTwo}
        visible={visibleSections.includes(projectTwo.current)}
        index={2}
        title="Cardiovascular Disease Risk Prediction"
        description="A machine learning system that predicts cardiovascular disease risk using clinical data and feature engineering."
        tech={['Python', 'Scikit-learn', 'Pandas', 'SQL']}
        links={[
          { label: 'View project', href: '/projects/cvd-risk-prediction', iconEnd: 'arrow-right' },
          { label: 'GitHub', href: 'https://github.com/Isaackjoshua/Cardiovascular-Disease-Risk-Prediction-Model', icon: 'github', secondary: true },
        ]}
        model={{
          type: 'laptop',
          alt: 'Cardiovascular risk prediction project preview',
          textures: [
            {
              srcSet: `${cvdTexture} 1600w`,
              placeholder: cvdTexture,
            },
          ],
        }}
      />
      <ProjectSummary
        id="project-3"
        sectionRef={projectThree}
        visible={visibleSections.includes(projectThree.current)}
        index={3}
        title="Mobile Money Escrow System"
        description="A backend system to reduce fraud in mobile money transactions by introducing an escrow mechanism for telecom payment systems."
        tech={['PostgreSQL', 'REST APIs', 'Linux', 'Docker']}
        links={[
          { label: 'View project', href: '/projects/mobile-money-escrow', iconEnd: 'arrow-right' },
          { label: 'GitHub', href: config.github, icon: 'github', secondary: true },
        ]}
        model={{
          type: 'laptop',
          alt: 'Mobile money escrow system project preview',
          textures: [
            {
              srcSet: `${escrowTexture} 1600w`,
              placeholder: escrowTexture,
            },
          ],
        }}
      />
      <Profile
        sectionRef={details}
        visible={visibleSections.includes(details.current)}
        id="details"
      />
      <Footer />
    </div>
  );
};
