import { caseStudyTemplate } from "@forma/shared";

export const caseStudyService = {
  getTemplate() {
    return {
      sections: caseStudyTemplate,
      visibility: ["draft", "public", "portfolio-only"]
    };
  }
};
