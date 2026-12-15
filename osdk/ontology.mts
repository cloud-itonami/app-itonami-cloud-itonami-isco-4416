import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-4416 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPersonnelFile = defineObject({
  apiName: "PersonnelFile",
  displayName: "Personnel File",
  pluralDisplayName: "Personnel Files",
  description: "A personnel record for an individual employee containing identity, position, and compliance data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shainId: str(),
    shimei: str(),
    nyushaBi: ts(),
    kyushaBi: ts(),
    activeFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPositionRecord = defineObject({
  apiName: "PositionRecord",
  displayName: "Position Record",
  pluralDisplayName: "Position Records",
  description: "A registered position within the organization with required fields and background-check requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shokubiCode: str(),
    shokumei: str(),
    requiredFields: str(),
    backgroundCheckRequired: bool(),
    createdTs: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOnboardingRequest = defineObject({
  apiName: "OnboardingRequest",
  displayName: "Onboarding Request",
  pluralDisplayName: "Onboarding Requests",
  description: "A request to onboard an individual into a position, subject to field-completeness and policy gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    submittedFields: str(),
    requestTs: ts(),
    status: str(),
    completenessScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBackgroundCheckRecord = defineObject({
  apiName: "BackgroundCheckRecord",
  displayName: "Background Check Record",
  pluralDisplayName: "Background Check Records",
  description: "A record of a background check performed on an individual, with clearance status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkTs: ts(),
    clearedFlag: bool(),
    reviewerShimei: str(),
    notes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "A decision record produced by the PersonnelClerksGovernor in the langgraph pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionTs: ts(),
    outcome: str(),
    policyViolations: int(),
    humanApprovalRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssignedToPosition = defineLink({
  apiName: "assignedToPosition",
  one: {
    object: objPersonnelFile,
    metadata: {
      apiName: "personnelFiles",
      displayName: "personnelFiles",
      pluralDisplayName: "personnelFiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPositionRecord,
    metadata: {
      apiName: "positionRecord",
      displayName: "positionRecord",
      pluralDisplayName: "positionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInitiatedByRequest = defineLink({
  apiName: "initiatedByRequest",
  one: {
    object: objOnboardingRequest,
    metadata: {
      apiName: "onboardingRequests",
      displayName: "onboardingRequests",
      pluralDisplayName: "onboardingRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPersonnelFile,
    metadata: {
      apiName: "personnelFile",
      displayName: "personnelFile",
      pluralDisplayName: "personnelFile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRequiresBackgroundCheck = defineLink({
  apiName: "requiresBackgroundCheck",
  one: {
    object: objPositionRecord,
    metadata: {
      apiName: "backgroundChecks",
      displayName: "backgroundChecks",
      pluralDisplayName: "backgroundChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBackgroundCheckRecord,
    metadata: {
      apiName: "positionRecord",
      displayName: "positionRecord",
      pluralDisplayName: "positionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducedDecision = defineLink({
  apiName: "producedDecision",
  one: {
    object: objOnboardingRequest,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "onboardingRequest",
      displayName: "onboardingRequest",
      pluralDisplayName: "onboardingRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoversPersonnelFile = defineLink({
  apiName: "coversPersonnelFile",
  one: {
    object: objBackgroundCheckRecord,
    metadata: {
      apiName: "backgroundChecks",
      displayName: "backgroundChecks",
      pluralDisplayName: "backgroundChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPersonnelFile,
    metadata: {
      apiName: "personnelFileRef5",
      displayName: "personnelFileRef5",
      pluralDisplayName: "personnelFileRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitOnboardingRequest = defineCreateObjectAction({
  objectType: objOnboardingRequest,
  apiName: "submit-onboarding-request",
  displayName: "Submit Onboarding Request",
  description: "Creates a new onboarding request for an individual entering a position.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    submittedFields: reqStr(),
    requestTs: reqTs(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveBackgroundCheck = defineCreateObjectAction({
  objectType: objBackgroundCheckRecord,
  apiName: "approve-background-check",
  displayName: "Approve Background Check",
  description: "Marks a background check as cleared after review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkTs: reqTs(),
    clearedFlag: reqBool(),
    reviewerShimei: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunGovernancePipeline = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "run-governance-pipeline",
  displayName: "Run Governance Pipeline",
  description: "Executes the langgraph StateGraph (intake → advise → govern → decide) for a pending onboarding request.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionTs: reqTs(),
    outcome: reqStr(),
    policyViolations: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterPosition = defineCreateObjectAction({
  objectType: objPositionRecord,
  apiName: "register-position",
  displayName: "Register Position",
  description: "Registers a new position with required fields and background-check policy.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shokubiCode: reqStr(),
    shokumei: reqStr(),
    requiredFields: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivatePersonnelFile = defineCreateObjectAction({
  objectType: objPersonnelFile,
  apiName: "deactivate-personnel-file",
  displayName: "Deactivate Personnel File",
  description: "Sets the active flag to false and records the resignation date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shainId: reqStr(),
    shimei: reqStr(),
    nyushaBi: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
