import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordWaterQualityReading {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    ammoniaMgL: {
      displayName: 'AmmoniaMgL';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dissolvedOxygenMgL: {
      displayName: 'DissolvedOxygenMgL';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phLevel: {
      displayName: 'PhLevel';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    readingTimestamp: {
      displayName: 'ReadingTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    salinityPpt: {
      displayName: 'SalinityPpt';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    temperatureCelsius: {
      displayName: 'TemperatureCelsius';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create a new water quality reading linked to a pond, capturing dissolved oxygen, pH, temperature, and ammonia levels.
   */
  export interface Params {
    readonly ammoniaMgL?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dissolvedOxygenMgL: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly phLevel: ActionParam.PrimitiveType<'double'>;

    readonly readingTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly salinityPpt?: ActionParam.PrimitiveType<'double'> | null;

    readonly temperatureCelsius: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new water quality reading linked to a pond, capturing dissolved oxygen, pH, temperature, and ammonia levels.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordWaterQualityReading.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordWaterQualityReading.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new water quality reading linked to a pond, capturing dissolved oxygen, pH, temperature, and ammonia levels.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [ammoniaMgL]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} dissolvedOxygenMgL
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} phLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [readingTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} [salinityPpt]
 * @param {ActionParam.PrimitiveType<"double">} temperatureCelsius
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordWaterQualityReading extends ActionDefinition<recordWaterQualityReading.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordWaterQualityReading';
    description: 'Create a new water quality reading linked to a pond, capturing dissolved oxygen, pH, temperature, and ammonia levels.';
    displayName: 'Record Water Quality Reading';
    modifiedEntities: {
      WaterQualityReading: {
        created: true;
        modified: false;
      };
    };
    parameters: recordWaterQualityReading.ParamsDefinition;
    rid: 'ri.action.record-water-quality-reading';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-water-quality-reading';

    signatures: recordWaterQualityReading.Signatures;
  };
  apiName: 'recordWaterQualityReading';
  type: 'action';
  unsanitizedApiName: 'record-water-quality-reading';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordWaterQualityReading: recordWaterQualityReading = {
  apiName: 'recordWaterQualityReading',
  type: 'action',
  unsanitizedApiName: 'record-water-quality-reading',
  osdkMetadata: $osdkMetadata,
};
