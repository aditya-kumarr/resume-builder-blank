export type RawData = {
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    professionalSummary: string;
    bio: string;
  };
  workExperience: {
    position: string;
    company: string;
    description: string;
    location: string;
    points: string[];
    startDate: string;
    endDate: string;
  }[];
  projects: {
    position: string;
    company: string;
    points: string[];
    startDate: string;
    endDate: string;
  }[];
  education: {
    degree: string;
    school: string;
    startDate: string;
    endDate: string;
  }[];
  skills: string[];
};
