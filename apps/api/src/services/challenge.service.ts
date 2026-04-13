import { weeklyChallenges } from "@forma/shared";

export const challengeService = {
  listChallenges() {
    return weeklyChallenges;
  },

  submitVote(challengeId: string) {
    return {
      ok: true,
      challengeId,
      message: "Vote recorded with clarity, creativity, and usability rubric."
    };
  }
};
