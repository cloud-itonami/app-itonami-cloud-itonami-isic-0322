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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-0322 under ADR-2608130100 and ADR-0093.",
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

export const objPondRecord = defineObject({
  apiName: "PondRecord",
  displayName: "Pond Record",
  pluralDisplayName: "Pond Records",
  description: "A registered pond, tank, or raceway within the freshwater aquaculture facility, holding stock and water-quality data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pondName: str(),
    facilityZone: str(),
    surfaceAreaSquareMeters: dbl(),
    stockCount: int(),
    averageWeightGrams: dbl(),
    lastStockingDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWaterQualityReading = defineObject({
  apiName: "WaterQualityReading",
  displayName: "Water Quality Reading",
  pluralDisplayName: "Water Quality Readings",
  description: "A point-in-time measurement of water quality parameters for a pond or tank.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dissolvedOxygenMgL: dbl(),
    phLevel: dbl(),
    temperatureCelsius: dbl(),
    ammoniaMgL: dbl(),
    salinityPpt: dbl(),
    readingTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHealthConcernFlag = defineObject({
  apiName: "HealthConcernFlag",
  displayName: "Health Concern Flag",
  pluralDisplayName: "Health Concern Flags",
  description: "A flagged health or water-quality concern requiring human escalation, such as disease outbreak or oxygen depletion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernType: str(),
    severityLevel: str(),
    description: str(),
    flaggedAt: ts(),
    isEscalatedToHuman: bool(),
    resolvedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperationSchedule = defineObject({
  apiName: "OperationSchedule",
  displayName: "Operation Schedule",
  pluralDisplayName: "Operation Schedules",
  description: "A proposed farm operation such as feeding, water exchange, or harvest scheduling.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationType: str(),
    proposedStartTime: ts(),
    estimatedDurationMinutes: int(),
    proposedBy: str(),
    approvalStatus: str(),
    effect: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrderProposal = defineObject({
  apiName: "SupplyOrderProposal",
  displayName: "Supply Order Proposal",
  pluralDisplayName: "Supply Order Proposals",
  description: "A procurement proposal for feed, fingerlings, or equipment needed by the farm.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemCategory: str(),
    itemName: str(),
    quantity: int(),
    unitOfMeasure: str(),
    estimatedCostYen: dbl(),
    proposedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPondHasWaterQualityReading = defineLink({
  apiName: "pondHasWaterQualityReading",
  one: {
    object: objPondRecord,
    metadata: {
      apiName: "waterQualityReadings",
      displayName: "waterQualityReadings",
      pluralDisplayName: "waterQualityReadings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWaterQualityReading,
    metadata: {
      apiName: "pondRecord",
      displayName: "pondRecord",
      pluralDisplayName: "pondRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPondHasHealthConcernFlag = defineLink({
  apiName: "pondHasHealthConcernFlag",
  one: {
    object: objPondRecord,
    metadata: {
      apiName: "healthConcernFlags",
      displayName: "healthConcernFlags",
      pluralDisplayName: "healthConcernFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHealthConcernFlag,
    metadata: {
      apiName: "pondRecord",
      displayName: "pondRecord",
      pluralDisplayName: "pondRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPondHasOperationSchedule = defineLink({
  apiName: "pondHasOperationSchedule",
  one: {
    object: objPondRecord,
    metadata: {
      apiName: "operationSchedules",
      displayName: "operationSchedules",
      pluralDisplayName: "operationSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperationSchedule,
    metadata: {
      apiName: "pondRecord",
      displayName: "pondRecord",
      pluralDisplayName: "pondRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperationScheduleRequiresSupply = defineLink({
  apiName: "operationScheduleRequiresSupply",
  one: {
    object: objOperationSchedule,
    metadata: {
      apiName: "requiredSupplyProposals",
      displayName: "requiredSupplyProposals",
      pluralDisplayName: "requiredSupplyProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrderProposal,
    metadata: {
      apiName: "operationSchedule",
      displayName: "operationSchedule",
      pluralDisplayName: "operationSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHealthConcernFlagTriggersOperation = defineLink({
  apiName: "healthConcernFlagTriggersOperation",
  one: {
    object: objHealthConcernFlag,
    metadata: {
      apiName: "triggeredOperationSchedules",
      displayName: "triggeredOperationSchedules",
      pluralDisplayName: "triggeredOperationSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperationSchedule,
    metadata: {
      apiName: "healthConcernFlag",
      displayName: "healthConcernFlag",
      pluralDisplayName: "healthConcernFlag",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogPondStockUpdate = defineCreateObjectAction({
  objectType: objPondRecord,
  apiName: "log-pond-stock-update",
  displayName: "Log Pond Stock Update",
  description: "Record a stock count or weight change for a pond, updating stockCount and averageWeightGrams.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pondName: reqStr(),
    facilityZone: reqStr(),
    surfaceAreaSquareMeters: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordWaterQualityReading = defineCreateObjectAction({
  objectType: objWaterQualityReading,
  apiName: "record-water-quality-reading",
  displayName: "Record Water Quality Reading",
  description: "Create a new water quality reading linked to a pond, capturing dissolved oxygen, pH, temperature, and ammonia levels.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dissolvedOxygenMgL: reqDbl(),
    phLevel: reqDbl(),
    temperatureCelsius: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagHealthConcern = defineCreateObjectAction({
  objectType: objHealthConcernFlag,
  apiName: "flag-health-concern",
  displayName: "Flag Health Concern",
  description: "Raise a health or water-quality concern flag that always escalates to a human operator.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    severityLevel: reqStr(),
    description: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeOperationSchedule = defineCreateObjectAction({
  objectType: objOperationSchedule,
  apiName: "propose-operation-schedule",
  displayName: "Propose Operation Schedule",
  description: "Submit a proposed feeding, water-exchange, or harvest schedule for human approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationType: reqStr(),
    proposedStartTime: reqTs(),
    estimatedDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitSupplyOrderProposal = defineCreateObjectAction({
  objectType: objSupplyOrderProposal,
  apiName: "submit-supply-order-proposal",
  displayName: "Submit Supply Order Proposal",
  description: "Create a procurement proposal for feed, fingerlings, or equipment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemCategory: reqStr(),
    itemName: reqStr(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateHealthConcernToHuman = defineCreateObjectAction({
  objectType: objHealthConcernFlag,
  apiName: "escalate-health-concern-to-human",
  displayName: "Escalate Health Concern to Human",
  description: "Mark a health concern flag as escalated to a human operator for review and treatment decisions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    severityLevel: reqStr(),
    description: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
