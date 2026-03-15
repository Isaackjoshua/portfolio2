import escrowBackground from '~/assets/projects/mobile-money-escrow.svg';
import { Footer } from '~/components/footer';
import { Link } from '~/components/link';
import { List, ListItem } from '~/components/list';
import {
  ProjectBackground,
  ProjectContainer,
  ProjectHeader,
  ProjectSection,
  ProjectSectionContent,
  ProjectSectionHeading,
  ProjectSectionText,
  ProjectTextRow,
} from '~/layouts/project';
import { baseMeta } from '~/utils/meta';
import config from '~/config.json';

const title = 'Mobile Money Escrow System';
const description =
  'A backend system designed to reduce fraud in mobile money transactions by introducing an escrow mechanism for payments such as Mpesa, Tigo Pesa, and other telecom payment systems.';
const roles = ['Backend Systems', 'Fraud Prevention', 'Payments'];

// TODO: Replace with the specific project repo when available.
const githubUrl = config.github;

export const meta = () => {
  return baseMeta({ title, description, prefix: 'Projects' });
};

export const MobileMoneyEscrow = () => {
  return (
    <>
      <ProjectContainer>
        <ProjectBackground src={escrowBackground} placeholder={escrowBackground} opacity={0.85} />
        <ProjectHeader title={title} description={description} roles={roles} url={githubUrl} linkLabel="View GitHub" />

        <ProjectSection padding="top">
          <ProjectSectionContent>
            <ProjectTextRow width="m">
              <ProjectSectionHeading>Problem</ProjectSectionHeading>
              <ProjectSectionText>
                In many mobile money workflows, once a payment is pushed or sent, users
                have limited recourse if there is fraud, a dispute, or a mismatch between
                delivery and payment. This project explores an escrow layer that can hold
                funds until both sides meet agreed conditions.
              </ProjectSectionText>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>

        <ProjectSection light>
          <ProjectSectionContent>
            <ProjectTextRow width="m">
              <ProjectSectionHeading>Core Ideas</ProjectSectionHeading>
              <ProjectSectionText as="div">
                <List>
                  <ListItem>Escrow holds that only release when verification succeeds.</ListItem>
                  <ListItem>Dispute flows that lock funds and enable review.</ListItem>
                  <ListItem>Idempotent operations, audit logs, and reconciliation support.</ListItem>
                  <ListItem>API-first design for telecom payment integrations.</ListItem>
                </List>
              </ProjectSectionText>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>

        <ProjectSection>
          <ProjectSectionContent>
            <ProjectTextRow width="m">
              <ProjectSectionHeading>Tech Stack</ProjectSectionHeading>
              <ProjectSectionText>
                PostgreSQL for ledgers and transactional consistency, REST APIs for
                integration, and Linux as the deployment target. Docker is used for local
                development and reproducible environments.
              </ProjectSectionText>
              <ProjectSectionText>
                Repo: <Link href={githubUrl}>{githubUrl}</Link>
              </ProjectSectionText>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>
      </ProjectContainer>
      <Footer />
    </>
  );
};
