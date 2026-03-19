import { Document, Page, pdf } from "@react-pdf/renderer";
import fs from "fs/promises";
import React from "react";
import { type RawData } from "./types.ts";
import {
  Heading,
  Subheading,
  Body,
  VStack,
  HStack,
  Bold,
  Divider,
  Small,
  Space,
  BoldSmall,
} from "./components.tsx";

type Props = {
  data: RawData;
};

export const ResumePDF: React.FC<Props> = ({ data }) => {
  const { personalInfo, workExperience, projects, education, skills } = data;

  return (
    <Document>
      <Page style={{ padding: 24, fontSize: 11 }}>
        <VStack gap={1.5}>
          {/* Header */}
          <VStack gap={0.5}>
            <Heading>{personalInfo.fullName}</Heading>
            <Small>{personalInfo.professionalSummary}</Small>
            <Body>{personalInfo.bio}</Body>
            <VStack gap={0.2}>
              <Body>{personalInfo.email}</Body>
              <Body>{personalInfo.phone}</Body>
            </VStack>
          </VStack>

          <Divider />

          {/* Work Experience */}
          <VStack gap={1}>
            <Subheading>Work Experience</Subheading>

            {workExperience.map((w, i) => (
              <VStack gap={0.5} key={i}>
                <HStack justify="space-between" align="flex-start">
                  <Bold>{w.position}</Bold>
                  <Small>
                    {w.startDate} - {w.endDate}
                  </Small>
                </HStack>

                <Small>{w.company}</Small>
                {w.location && <BoldSmall>{w.location}</BoldSmall>}
                {w.description && <Body>{w.description}</Body>}

                <VStack gap={0.2} mt={0.3}>
                  {w.points.map((p, idx) => (
                    <HStack key={idx} align="flex-start" gap={0.5}>
                      <Body>•</Body>
                      <Small>{p}</Small>
                    </HStack>
                  ))}
                </VStack>
                {i < workExperience.length - 1 && <Space st={0.5} />}
              </VStack>
            ))}
          </VStack>

          <Divider />

          {/* Projects */}
          <VStack gap={1}>
            <Subheading>Projects</Subheading>
            {projects.map((p, i) => (
              <VStack gap={0.5} key={i}>
                <HStack justify="space-between" align="flex-start">
                  <Bold>{p.position}</Bold>
                  <Small>
                    {p.startDate} - {p.endDate}
                  </Small>
                </HStack>
                <Small>{p.company}</Small>
                <VStack gap={0.2} mt={0.3}>
                  {p.points.map((pt, idx) => (
                    <HStack key={idx} align="flex-start" gap={0.5}>
                      <Body>•</Body>
                      <Small>{pt}</Small>
                    </HStack>
                  ))}
                </VStack>
                {i < projects.length - 1 && <Space st={0.5} />}
              </VStack>
            ))}
          </VStack>

          <Divider />

          {/* Education */}
          <VStack gap={1}>
            <Subheading>Education</Subheading>
            {education.map((e, i) => (
              <VStack gap={0.3} key={i}>
                <HStack justify="space-between" align="flex-start">
                  <Bold>{e.degree}</Bold>
                  <Small>
                    {e.startDate} - {e.endDate}
                  </Small>
                </HStack>
                <Body>{e.school}</Body>
              </VStack>
            ))}
          </VStack>

          <Divider />

          {/* Skills */}
          <VStack gap={1}>
            <Subheading>Skills</Subheading>
            <HStack gap={0.3}>
              {skills.map((skill, i) => (
                <Body key={i}>• {skill}</Body>
              ))}
            </HStack>
          </VStack>
        </VStack>
      </Page>
    </Document>
  );
};
