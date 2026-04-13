import { type NormalizedAssessmentResult, type TraitScores } from "./normalized";

const STORAGE_KEY_PREFIX = "rasit_local_result_";

type ProfileMeta = {
  archetype: string;
  eName: string;
  iName: string;
  scriptureRef: string;
  scriptureText: string;
};

const PROFILE_META: Record<string, ProfileMeta> = {
  FV: {
    archetype: "Future Visionary",
    eName: "The Innovator",
    iName: "The Dreamer",
    scriptureRef: "Isaiah 43:19",
    scriptureText: "See, I am doing a new thing."
  },
  WL: {
    archetype: "Wise Leader",
    eName: "The Director",
    iName: "The Strategist",
    scriptureRef: "Proverbs 29:18",
    scriptureText: "Where there is no vision, the people perish."
  },
  PE: {
    archetype: "Present Enthusiast",
    eName: "The Adventurer",
    iName: "The Harmonizer",
    scriptureRef: "Psalm 118:24",
    scriptureText: "This is the day the Lord has made; let us rejoice."
  },
  CT: {
    archetype: "Catalyst",
    eName: "The Motivator",
    iName: "The Thinker",
    scriptureRef: "2 Timothy 1:6",
    scriptureText: "Fan into flame the gift of God."
  },
  DB: {
    archetype: "Doubter",
    eName: "The Analyst",
    iName: "The Critic",
    scriptureRef: "1 Thessalonians 5:21",
    scriptureText: "Test everything; hold fast what is good."
  },
  SK: {
    archetype: "Seeker",
    eName: "The Explorer",
    iName: "The Philosopher",
    scriptureRef: "Jeremiah 29:13",
    scriptureText: "You will seek me and find me."
  },
  IN: {
    archetype: "The Inspired",
    eName: "The Creator",
    iName: "The Visionary",
    scriptureRef: "Habakkuk 2:2",
    scriptureText: "Write the vision and make it plain."
  }
};

const TRAIT_LABELS: Array<{ key: keyof TraitScores; title: string; faculty: string; greekName: string }> = [
  { key: "conscientiousness", title: "Conscientiousness", faculty: "Mind", greekName: "Dianoia" },
  { key: "hope", title: "Hope", faculty: "Vision", greekName: "Elpis" },
  { key: "selfDiscipline", title: "Self-Discipline", faculty: "Will", greekName: "Enkrateia" },
  { key: "emotionalStability", title: "Emotional Stability", faculty: "Heart", greekName: "Kardia" },
  { key: "socialCompetence", title: "Social Competence", faculty: "Relational Self", greekName: "Koinonia" }
];

function avg(values: number[]) {
  const safe = values.map((v) => Number.isFinite(v) ? v : 3);
  return safe.reduce((sum, v) => sum + v, 0) / safe.length;
}

function clampLikert(value: number) {
  return Math.max(1, Math.min(5, value));
}

function rounded1(value: number) {
  return Math.round(value * 10) / 10;
}

function asLikertArray(answers: number[]) {
  return Array.from({ length: 20 }, (_, i) => clampLikert(Number(answers[i] ?? 3)));
}

function buildTraitScores(answers: number[]): TraitScores {
  return {
    conscientiousness: rounded1(avg([answers[0], answers[1], answers[5]])),
    hope: rounded1(avg([answers[2], answers[3], answers[10], answers[11]])),
    selfDiscipline: rounded1(avg([answers[4], answers[5], answers[12], answers[15]])),
    emotionalStability: rounded1(avg([answers[6], answers[7], answers[14], 6 - answers[19]])),
    socialCompetence: rounded1(avg([answers[8], answers[9], answers[16], answers[18]]))
  };
}

function buildArchetypeScores(answers: number[]) {
  return {
    FV: rounded1(avg([answers[2], answers[3], answers[10], answers[11], answers[13]])),
    WL: rounded1(avg([answers[0], answers[1], answers[5], answers[15], answers[16]])),
    PE: rounded1(avg([answers[8], answers[9], answers[17]])),
    CT: rounded1(avg([answers[12], answers[15], answers[18]])),
    DB: rounded1(avg([6 - answers[10], 6 - answers[12], answers[14], answers[19]])),
    SK: rounded1(avg([answers[10], answers[14], answers[17], answers[19]])),
    IN: rounded1(avg([answers[11], answers[13], answers[17], answers[19]]))
  };
}

function sortedArchetypes(scores: Record<string, number>) {
  return Object.entries(scores).sort((a, b) => b[1] - a[1]);
}

function buildToken() {
  const now = Date.now().toString(36);
  const rnd = Math.random().toString(36).slice(2, 8);
  return `local-${now}-${rnd}`;
}

function normalizeRange(score: number) {
  if (score >= 4.4) return "Very High";
  if (score >= 3.8) return "High";
  if (score >= 3.0) return "Moderate";
  if (score >= 2.2) return "Developing";
  return "Emerging";
}

function safeJsonParse<T>(value: string | null): T | null {
  if (!value) return null;
  try {
    return JSON.parse(value) as T;
  } catch {
    return null;
  }
}

export async function submitAssessmentWithFallback(answersInput: number[]): Promise<{ token: string }> {
  const answers = asLikertArray(answersInput);

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);
    const res = await fetch("/api/assessment/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers }),
      signal: controller.signal
    });
    clearTimeout(timeoutId);

    if (!res.ok) throw new Error("submit-failed");
    const data = await res.json();
    if (!data || typeof data.token !== "string" || !data.token) throw new Error("invalid-submit-response");
    return { token: data.token };
  } catch {
    const localResult = buildLocalResult(answers);
    saveLocalResult(localResult);
    return { token: localResult.token };
  }
}

export async function fetchResultWithFallback(token: string): Promise<NormalizedAssessmentResult> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(`/api/assessment/result/${token}`, { signal: controller.signal });
    clearTimeout(timeoutId);
    if (!res.ok) throw new Error("result-not-found");
    const data = await res.json();
    return data as NormalizedAssessmentResult;
  } catch {
    const local = getLocalResult(token);
    if (local) return local;
    throw new Error("Profile not found.");
  }
}

export function saveLocalResult(result: NormalizedAssessmentResult) {
  try {
    localStorage.setItem(`${STORAGE_KEY_PREFIX}${result.token}`, JSON.stringify(result));
  } catch {
    // Ignore storage failures; caller still gets computed result in-memory flow.
  }
}

export function getLocalResult(token: string): NormalizedAssessmentResult | null {
  const parsed = safeJsonParse<NormalizedAssessmentResult>(
    typeof localStorage === "undefined" ? null : localStorage.getItem(`${STORAGE_KEY_PREFIX}${token}`)
  );
  return parsed;
}

export function buildLocalResult(answersInput: number[]): NormalizedAssessmentResult {
  const answers = asLikertArray(answersInput);
  const traitScores = buildTraitScores(answers);
  const archetypeScores = buildArchetypeScores(answers);
  const ranked = sortedArchetypes(archetypeScores);

  const topCode = ranked[0]?.[0] ?? "FV";
  const secondCode = ranked[1]?.[0] ?? "WL";
  const topScore = ranked[0]?.[1] ?? 3.5;

  const extScore = avg([answers[8], answers[9], answers[16], answers[18]]);
  const intScore = avg([answers[14], answers[17], answers[19], 6 - answers[16]]);
  const isExtrovert = extScore >= intScore;

  const meta = PROFILE_META[topCode] ?? PROFILE_META.FV;
  const subprofile = isExtrovert ? meta.eName : meta.iName;
  const profileCode = `${topCode.toLowerCase()}-${isExtrovert ? "e" : "i"}`;
  const profileCodeUpper = `${topCode}-${isExtrovert ? "E" : "I"}`;
  const secondMeta = PROFILE_META[secondCode] ?? PROFILE_META.WL;

  const strongestTrait = TRAIT_LABELS
    .map((t) => ({ ...t, score: traitScores[t.key] }))
    .sort((a, b) => b.score - a.score)[0];
  const weakestTrait = TRAIT_LABELS
    .map((t) => ({ ...t, score: traitScores[t.key] }))
    .sort((a, b) => a.score - b.score)[0];

  const token = buildToken();
  const nowIso = new Date().toISOString();
  const rechargePct = Math.round((intScore / (extScore + intScore)) * 100);
  const deployPct = 100 - rechargePct;
  const ieScore = rounded1(extScore - intScore);
  const formationWord = `${strongestTrait.title} in service of ${weakestTrait.title}`;

  return {
    token,
    profileCode,
    archetype: meta.archetype,
    subprofile,
    designation: profileCodeUpper,
    isExtrovert,
    discAlignment: isExtrovert ? "Mobilizer Alignment" : "Contemplative Alignment",
    cognitiveStack: `${strongestTrait.faculty} -> Discernment -> Service`,
    shadowArchetype: secondMeta.archetype,
    interactionTerm: `${strongestTrait.title} x ${weakestTrait.title}`,
    interactionTermName: "Formation Tension",
    traitScores,
    archetypeScores,
    panels: {
      seal: {
        title: "The Seal",
        content: `Your current profile expression is ${subprofile} (${profileCodeUpper}).\n\nThis local deployment-safe report is generated from your assessment responses and preserves the same route and visual experience.`,
        scriptureReference: meta.scriptureRef,
        scriptureText: meta.scriptureText
      },
      tensions: {
        title: "The Tensions",
        content: `Your strongest movement currently leans toward ${strongestTrait.title}, while your growth edge is ${weakestTrait.title}.\n\nFormation accelerates when both are stewarded together in daily practice.`
      },
      soulMap: {
        title: "The Soul Map",
        content: `Trait scores indicate your strongest expression is ${strongestTrait.title} (${strongestTrait.score.toFixed(1)}).\n\nYour developing edge is ${weakestTrait.title} (${weakestTrait.score.toFixed(1)}).`
      },
      formationWord: {
        title: "The Formation Word",
        content: `Formation word: ${formationWord}.\n\nPractice one concrete action this week that applies your strength to your growth edge.`
      },
      rhythm: {
        title: "The Rhythm",
        content: `Recharge/Deploy pattern: ${rechargePct}% recharge and ${deployPct}% deploy.\n\nHonor both solitude and service rhythms to avoid drift.`
      }
    },
    name: null,
    createdAt: nowIso,
    identityData: {
      profileCode: profileCodeUpper,
      archetype: meta.archetype,
      subprofile,
      designation: profileCodeUpper,
      isExtrovert,
      discAlignment: isExtrovert ? "Mobilizer Alignment" : "Contemplative Alignment",
      cognitiveStack: `${strongestTrait.faculty} -> Discernment -> Service`,
      shadowArchetype: secondMeta.archetype,
      identityStatement: `You are currently expressing as ${subprofile}, a ${isExtrovert ? "outward" : "inward"} orientation of the ${meta.archetype} archetype.`,
      coefficientSummary: `Top archetype score: ${topCode} (${topScore.toFixed(1)}).`,
      scripture: {
        reference: meta.scriptureRef,
        text: meta.scriptureText
      }
    },
    soulFaculties: TRAIT_LABELS.map((trait) => {
      const score = traitScores[trait.key];
      return {
        faculty: trait.faculty,
        greekName: trait.greekName,
        trait: trait.title,
        scoreRange: normalizeRange(score),
        expression: `Current expression score: ${score.toFixed(1)}`
      };
    }),
    tensionsData: {
      shadowArchetype: secondMeta.archetype,
      shadowNarrative: `When overextended, ${subprofile} can over-index on ${strongestTrait.title} without balancing ${weakestTrait.title}.`,
      inferiorFunction: weakestTrait.faculty,
      inferiorFunctionNarrative: `${weakestTrait.title} is the current stretch area where intentional practice will produce growth.`,
      weakestDisc: weakestTrait.title,
      weakestDiscNarrative: `Develop this trait through weekly rhythm, accountability, and consistent reflection.`
    },
    rhythmData: {
      isExtrovert,
      ieModifier: ieScore,
      ieAppliedTo: "Relational energy cycle",
      rechargePct,
      deployPct,
      rechargeMode: isExtrovert
        ? "Recharge through active collaboration with intentional pauses."
        : "Recharge through solitude, reflection, and focused renewal.",
      deployMode: isExtrovert
        ? "Deploy strength through leadership and outward initiative."
        : "Deploy strength through thoughtful guidance and strategic depth.",
      cycleWarning: "Avoid long periods of only recharge or only deploy; sustainable rhythm requires both."
    },
    formationData: {
      interactionTerm: `${strongestTrait.title} + ${weakestTrait.title}`,
      interactionTermName: "Formation Tension",
      interactionTermDesc: `Your next growth season is shaped by applying ${strongestTrait.title} toward the development of ${weakestTrait.title}.`,
      formationWord,
      formationDeltaIndicator: `${strongestTrait.title} -> ${weakestTrait.title}`
    },
    ieScore,
    archetypeRankDeltas: ranked.map(([code, score], index) => ({
      code,
      name: PROFILE_META[code]?.archetype ?? code,
      score,
      rank: index + 1,
      delta: rounded1((ranked[0]?.[1] ?? score) - score)
    }))
  };
}
