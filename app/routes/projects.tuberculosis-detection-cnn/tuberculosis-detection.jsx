import tbBackground from '~/assets/projects/tuberculosis-detection.svg';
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

const title = 'Tuberculosis Detection CNN';
const description =
  'A deep learning model built with TensorFlow/Keras that detects Tuberculosis from medical imaging, with ROC-AUC evaluation, bias analysis, and Grad-CAM explainability.';
const roles = ['Deep Learning', 'Medical Imaging', 'Explainability'];

const githubUrl = 'https://github.com/Isaackjoshua/TB-Classifier';

export const meta = () => {
  return baseMeta({ title, description, prefix: 'Projects' });
};

export const TuberculosisDetection = () => {
  return (
    <>
      <ProjectContainer>
        <ProjectBackground src={tbBackground} placeholder={tbBackground} opacity={0.85} />
        <ProjectHeader title={title} description={description} roles={roles} url={githubUrl} linkLabel="View GitHub" />

        <ProjectSection padding="top">
          <ProjectSectionContent>
            <ProjectTextRow width="m">
              <ProjectSectionHeading>What I Built</ProjectSectionHeading>
              <ProjectSectionText>
                This project focuses on training and evaluating a convolutional neural
                network to detect Tuberculosis from medical imaging data. The goal is to
                create a system that is accurate, measurable, and explainable.
              </ProjectSectionText>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>

        <ProjectSection light>
          <ProjectSectionContent>
            <ProjectTextRow width="m">
              <ProjectSectionHeading>Highlights</ProjectSectionHeading>
              <ProjectSectionText as="div">
                <List>
                  <ListItem>End-to-end training and evaluation with TensorFlow/Keras.</ListItem>
                  <ListItem>ROC-AUC based evaluation for robust performance measurement.</ListItem>
                  <ListItem>Bias analysis across groups to spot uneven performance.</ListItem>
                  <ListItem>Grad-CAM visual explanations for model interpretability.</ListItem>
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
                Python, TensorFlow, Keras, NumPy, and standard ML evaluation tooling. For
                explainability and debugging, Grad-CAM is used to visualize salient image
                regions.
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
