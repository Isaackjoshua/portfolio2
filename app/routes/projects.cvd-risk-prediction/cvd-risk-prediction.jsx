import cvdBackground from '~/assets/projects/cvd-risk.svg';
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

const title = 'Cardiovascular Disease Risk Prediction';
const description =
  'A machine learning system that predicts cardiovascular disease risk using clinical data and feature engineering techniques.';
const roles = ['Machine Learning', 'Feature Engineering', 'Evaluation'];

const githubUrl =
  'https://github.com/Isaackjoshua/Cardiovascular-Disease-Risk-Prediction-Model';

export const meta = () => {
  return baseMeta({ title, description, prefix: 'Projects' });
};

export const CvdRiskPrediction = () => {
  return (
    <>
      <ProjectContainer>
        <ProjectBackground src={cvdBackground} placeholder={cvdBackground} opacity={0.85} />
        <ProjectHeader title={title} description={description} roles={roles} url={githubUrl} linkLabel="View GitHub" />

        <ProjectSection padding="top">
          <ProjectSectionContent>
            <ProjectTextRow width="m">
              <ProjectSectionHeading>Approach</ProjectSectionHeading>
              <ProjectSectionText>
                The core of this project is a clean ML pipeline built around clinical
                tabular data. It emphasizes preprocessing, feature engineering, and
                evaluation to produce a reliable risk estimate.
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
                  <ListItem>Feature engineering with clinically meaningful signals.</ListItem>
                  <ListItem>Reusable preprocessing pipeline (imputation, scaling, encoding).</ListItem>
                  <ListItem>Model selection and evaluation with appropriate metrics.</ListItem>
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
                Python, Pandas, NumPy, and Scikit-learn. Data handling and analysis are
                done in notebooks and scripts, with SQL used where it makes sense for
                structured datasets.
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
