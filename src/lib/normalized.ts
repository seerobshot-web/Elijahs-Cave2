export interface TraitScores {
  conscientiousness: number;
  hope: number;
  selfDiscipline: number;
  emotionalStability: number;
  socialCompetence: number;
}

export interface PanelData {
  title: string;
  content: string;
  scriptureReference?: string;
  scriptureText?: string;
}

export interface SoulFaculty {
  faculty: string;
  greekName: string;
  trait: string;
  scoreRange: string;
  expression: string;
}

export interface IdentityData {
  profileCode: string;
  archetype: string;
  subprofile: string;
  designation: string;
  isExtrovert: boolean;
  discAlignment: string;
  cognitiveStack: string;
  shadowArchetype: string;
  identityStatement: string;
  coefficientSummary: string;
  scripture: { reference: string; text: string };
}

export interface TensionsData {
  shadowArchetype: string;
  shadowNarrative: string;
  inferiorFunction: string;
  inferiorFunctionNarrative: string;
  weakestDisc: string;
  weakestDiscNarrative: string;
}

export interface RhythmData {
  isExtrovert: boolean;
  ieModifier: number;
  ieAppliedTo: string;
  rechargePct: number;
  deployPct: number;
  rechargeMode: string;
  deployMode: string;
  cycleWarning: string;
}

export interface FormationData {
  interactionTerm: string;
  interactionTermName: string;
  interactionTermDesc: string;
  formationWord: string;
  formationDeltaIndicator: string;
}

export interface ArchetypeRankEntry {
  code: string;
  name: string;
  score: number;
  rank: number;
  delta: number;
}

export interface NormalizedAssessmentResult {
  token: string;
  profileCode: string;
  archetype: string;
  subprofile: string;
  designation: string;
  isExtrovert: boolean;
  discAlignment: string;
  cognitiveStack: string;
  shadowArchetype: string;
  interactionTerm: string;
  interactionTermName: string;
  traitScores: TraitScores;
  archetypeScores: Record<string, number>;
  panels: {
    seal: PanelData;
    tensions: PanelData;
    soulMap: PanelData;
    formationWord: PanelData;
    rhythm: PanelData;
  };
  name: string | null;
  createdAt: string;
  identityData: IdentityData;
  soulFaculties: SoulFaculty[];
  tensionsData: TensionsData;
  rhythmData: RhythmData;
  formationData: FormationData;
  ieScore: number;
  archetypeRankDeltas: ArchetypeRankEntry[];
}

function asPanel(raw: unknown): PanelData {
  const p = (raw ?? {}) as Record<string, unknown>;
  return {
    title: String(p.title ?? ""),
    content: String(p.content ?? ""),
    scriptureReference: p.scriptureReference ? String(p.scriptureReference) : undefined,
    scriptureText: p.scriptureText ? String(p.scriptureText) : undefined,
  };
}

function asTraitScores(raw: unknown): TraitScores {
  const t = (raw ?? {}) as Record<string, unknown>;
  return {
    conscientiousness: Number(t.conscientiousness ?? 0),
    hope: Number(t.hope ?? 0),
    selfDiscipline: Number(t.selfDiscipline ?? 0),
    emotionalStability: Number(t.emotionalStability ?? 0),
    socialCompetence: Number(t.socialCompetence ?? 0),
  };
}

function asIdentityData(raw: unknown, fallback: Partial<NormalizedAssessmentResult>): IdentityData {
  if (raw && typeof raw === "object") {
    const d = raw as Record<string, unknown>;
    return {
      profileCode: String(d.profileCode ?? fallback.profileCode ?? ""),
      archetype: String(d.archetype ?? fallback.archetype ?? ""),
      subprofile: String(d.subprofile ?? fallback.subprofile ?? ""),
      designation: String(d.designation ?? fallback.designation ?? ""),
      isExtrovert: Boolean(d.isExtrovert ?? fallback.isExtrovert),
      discAlignment: String(d.discAlignment ?? fallback.discAlignment ?? ""),
      cognitiveStack: String(d.cognitiveStack ?? fallback.cognitiveStack ?? ""),
      shadowArchetype: String(d.shadowArchetype ?? fallback.shadowArchetype ?? ""),
      identityStatement: String(d.identityStatement ?? ""),
      coefficientSummary: String(d.coefficientSummary ?? ""),
      scripture: d.scripture && typeof d.scripture === "object"
        ? { reference: String((d.scripture as Record<string, unknown>).reference ?? ""), text: String((d.scripture as Record<string, unknown>).text ?? "") }
        : { reference: "", text: "" },
    };
  }
  return {
    profileCode: String(fallback.profileCode ?? ""),
    archetype: String(fallback.archetype ?? ""),
    subprofile: String(fallback.subprofile ?? ""),
    designation: String(fallback.designation ?? ""),
    isExtrovert: Boolean(fallback.isExtrovert),
    discAlignment: String(fallback.discAlignment ?? ""),
    cognitiveStack: String(fallback.cognitiveStack ?? ""),
    shadowArchetype: String(fallback.shadowArchetype ?? ""),
    identityStatement: "",
    coefficientSummary: "",
    scripture: { reference: "", text: "" },
  };
}

function asTensionsData(raw: unknown, fallback: Partial<NormalizedAssessmentResult>): TensionsData {
  if (raw && typeof raw === "object") {
    const d = raw as Record<string, unknown>;
    return {
      shadowArchetype: String(d.shadowArchetype ?? fallback.shadowArchetype ?? ""),
      shadowNarrative: String(d.shadowNarrative ?? ""),
      inferiorFunction: String(d.inferiorFunction ?? ""),
      inferiorFunctionNarrative: String(d.inferiorFunctionNarrative ?? ""),
      weakestDisc: String(d.weakestDisc ?? ""),
      weakestDiscNarrative: String(d.weakestDiscNarrative ?? ""),
    };
  }
  return {
    shadowArchetype: String(fallback.shadowArchetype ?? ""),
    shadowNarrative: "",
    inferiorFunction: "",
    inferiorFunctionNarrative: "",
    weakestDisc: "",
    weakestDiscNarrative: "",
  };
}

function asRhythmData(raw: unknown, fallback: Partial<NormalizedAssessmentResult>): RhythmData {
  if (raw && typeof raw === "object") {
    const d = raw as Record<string, unknown>;
    return {
      isExtrovert: Boolean(d.isExtrovert ?? fallback.isExtrovert),
      ieModifier: Number(d.ieModifier ?? 0),
      ieAppliedTo: String(d.ieAppliedTo ?? ""),
      rechargePct: Number(d.rechargePct ?? 50),
      deployPct: Number(d.deployPct ?? 50),
      rechargeMode: String(d.rechargeMode ?? ""),
      deployMode: String(d.deployMode ?? ""),
      cycleWarning: String(d.cycleWarning ?? ""),
    };
  }
  return {
    isExtrovert: Boolean(fallback.isExtrovert),
    ieModifier: 0,
    ieAppliedTo: "",
    rechargePct: 50,
    deployPct: 50,
    rechargeMode: "",
    deployMode: "",
    cycleWarning: "",
  };
}

function asFormationData(raw: unknown, fallback: Partial<NormalizedAssessmentResult>): FormationData {
  if (raw && typeof raw === "object") {
    const d = raw as Record<string, unknown>;
    return {
      interactionTerm: String(d.interactionTerm ?? fallback.interactionTerm ?? ""),
      interactionTermName: String(d.interactionTermName ?? fallback.interactionTermName ?? ""),
      interactionTermDesc: String(d.interactionTermDesc ?? ""),
      formationWord: String(d.formationWord ?? ""),
      formationDeltaIndicator: String(d.formationDeltaIndicator ?? ""),
    };
  }
  return {
    interactionTerm: String(fallback.interactionTerm ?? ""),
    interactionTermName: String(fallback.interactionTermName ?? ""),
    interactionTermDesc: "",
    formationWord: "",
    formationDeltaIndicator: "",
  };
}

function asSoulFaculties(raw: unknown): SoulFaculty[] {
  if (Array.isArray(raw)) {
    return raw.map((f: unknown) => {
      const d = (f ?? {}) as Record<string, unknown>;
      return {
        faculty: String(d.faculty ?? ""),
        greekName: String(d.greekName ?? ""),
        trait: String(d.trait ?? ""),
        scoreRange: String(d.scoreRange ?? ""),
        expression: String(d.expression ?? ""),
      };
    });
  }
  return [];
}

function asArchetypeRankDeltas(raw: unknown): ArchetypeRankEntry[] {
  if (Array.isArray(raw)) {
    return raw.map((e: unknown) => {
      const d = (e ?? {}) as Record<string, unknown>;
      return {
        code: String(d.code ?? ""),
        name: String(d.name ?? ""),
        score: Number(d.score ?? 0),
        rank: Number(d.rank ?? 0),
        delta: Number(d.delta ?? 0),
      };
    });
  }
  return [];
}

export function adaptApiResult(raw: unknown): NormalizedAssessmentResult {
  const r = (raw ?? {}) as Record<string, unknown>;
  const panels = (r.panels ?? {}) as Record<string, unknown>;

  const partial: Partial<NormalizedAssessmentResult> = {
    profileCode: String(r.profileCode ?? ""),
    archetype: String(r.archetype ?? ""),
    subprofile: String(r.subprofile ?? ""),
    designation: String(r.designation ?? ""),
    isExtrovert: Boolean(r.isExtrovert),
    discAlignment: String(r.discAlignment ?? ""),
    cognitiveStack: String(r.cognitiveStack ?? ""),
    shadowArchetype: String(r.shadowArchetype ?? ""),
    interactionTerm: String(r.interactionTerm ?? ""),
    interactionTermName: String(r.interactionTermName ?? ""),
  };

  return {
    token: String(r.token ?? ""),
    ...partial,
    profileCode: partial.profileCode!,
    archetype: partial.archetype!,
    subprofile: partial.subprofile!,
    designation: partial.designation!,
    isExtrovert: partial.isExtrovert!,
    discAlignment: partial.discAlignment!,
    cognitiveStack: partial.cognitiveStack!,
    shadowArchetype: partial.shadowArchetype!,
    interactionTerm: partial.interactionTerm!,
    interactionTermName: partial.interactionTermName!,
    traitScores: asTraitScores(r.traitScores),
    archetypeScores: (r.archetypeScores as Record<string, number>) ?? {},
    panels: {
      seal: asPanel(panels.seal),
      tensions: asPanel(panels.tensions),
      soulMap: asPanel(panels.soulMap),
      formationWord: asPanel(panels.formationWord),
      rhythm: asPanel(panels.rhythm),
    },
    name: r.name ? String(r.name) : null,
    createdAt: String(r.createdAt ?? new Date().toISOString()),
    identityData: asIdentityData(r.identityData, partial),
    soulFaculties: asSoulFaculties(r.soulFaculties),
    tensionsData: asTensionsData(r.tensionsData, partial),
    rhythmData: asRhythmData(r.rhythmData, partial),
    formationData: asFormationData(r.formationData, partial),
    ieScore: Number(r.ieScore ?? 0),
    archetypeRankDeltas: asArchetypeRankDeltas(r.archetypeRankDeltas),
  };
}
