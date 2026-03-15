import { Button } from '~/components/button';
import { DecoderText } from '~/components/decoder-text';
import { Divider } from '~/components/divider';
import { Heading } from '~/components/heading';
import { Image } from '~/components/image';
import { Link } from '~/components/link';
import { List, ListItem } from '~/components/list';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { Transition } from '~/components/transition';
import { Fragment, useState } from 'react';
import config from '~/config.json';
import meImage from '~/assets/Me.jpeg';
import styles from './profile.module.css';

const ProfileText = ({ visible, titleId }) => (
  <Fragment>
    <Heading className={styles.title} data-visible={visible} level={3} id={titleId}>
      <DecoderText text="Hi there" start={visible} delay={500} />
    </Heading>
    <Text className={styles.description} data-visible={visible} size="l" as="p">
      I’m Isaack Joshua, a Software developer focused on AI, machine learning and backend
      systems. I enjoy building intelligent systems that solve real-world problems,
      especially in healthcare and financial technology.
    </Text>
    <Text className={styles.description} data-visible={visible} size="l" as="p">
      Contacts:{' '}
      <Link href={config.linkedin}>LinkedIn</Link>
      {', '}
      <Link href={`https://wa.me/${config.whatsapp.replace(/[^0-9]/g, '')}`}>
        WhatsApp
      </Link>
      {', '}
      <Link href={config.github}>GitHub</Link>.
    </Text>
  </Fragment>
);

const SkillGroup = ({ title, items, visible }) => (
  <div className={styles.skillGroup} data-visible={visible}>
    <Text className={styles.skillTitle} as="h3" size="s">
      {title}
    </Text>
    <List className={styles.skillList}>
      {items.map(item => (
        <ListItem key={item}>{item}</ListItem>
      ))}
    </List>
  </div>
);

export const Profile = ({ id, visible, sectionRef }) => {
  const [focused, setFocused] = useState(false);
  const titleId = `${id}-title`;
  const skills = [
    { title: 'Programming', items: ['Python', 'SQL', 'JavaScript'] },
    { title: 'Frontend', items: ['React', 'React Native', 'HTML & CSS'] },
    {
      title: 'AI / Machine Learning',
      items: ['TensorFlow', 'Keras', 'Scikit-learn', 'Pandas', 'NumPy'],
    },
    { title: 'Backend / Systems', items: ['FastAPI', 'PostgreSQL', 'REST APIs', 'Linux (Ubuntu)'] },
    { title: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Docker (basic)'] },
  ];

  return (
    <Section
      className={styles.profile}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      as="section"
      id={id}
      ref={sectionRef}
      aria-labelledby={titleId}
      tabIndex={-1}
    >
      <Transition in={visible || focused} timeout={0}>
        {({ visible, nodeRef }) => (
          <div className={styles.content} ref={nodeRef}>
            <div className={styles.column}>
              <ProfileText visible={visible} titleId={titleId} />
              <Button
                secondary
                className={styles.button}
                data-visible={visible}
                href="/contact"
                icon="send"
              >
                Send me a message
              </Button>
            </div>
            <div className={styles.column}>
              <div className={styles.portrait} data-visible={visible}>
                <Image
                  reveal
                  cover
                  delay={100}
                  src={meImage}
                  placeholder={meImage}
                  width={2340}
                  height={2560}
                  sizes="(max-width: 696px) 100vw, 520px"
                  alt="Portrait of Isaack Joshua"
                />
              </div>
              <div className={styles.tag} aria-hidden>
                <Divider
                  notchWidth="64px"
                  notchHeight="8px"
                  collapsed={!visible}
                  collapseDelay={1000}
                />
                <div className={styles.tagText} data-visible={visible}>
                  Skills
                </div>
              </div>
              <div className={styles.skillsGrid} aria-label="Skills">
                {skills.map(group => (
                  <SkillGroup
                    key={group.title}
                    title={group.title}
                    items={group.items}
                    visible={visible}
                  />
                ))}
              </div>
              <div className={styles.quickInfo} data-visible={visible}>
                <Text className={styles.quickTitle} as="h3" size="s">
                  Location
                </Text>
                <Text className={styles.quickValue} as="p" size="l">
                  {config.location}
                </Text>
                <Text className={styles.quickTitle} as="h3" size="s">
                  WhatsApp
                </Text>
                <Text className={styles.quickValue} as="p" size="l">
                  <Link href={`https://wa.me/${config.whatsapp.replace(/[^0-9]/g, '')}`}>
                    {config.whatsapp}
                  </Link>
                </Text>
                <Text className={styles.quickTitle} as="h3" size="s">
                  GitHub
                </Text>
                <Text className={styles.quickValue} as="p" size="l">
                  <Link href={config.github}>{config.github.replace('https://', '')}</Link>
                </Text>
              </div>
            </div>
          </div>
        )}
      </Transition>
    </Section>
  );
};
