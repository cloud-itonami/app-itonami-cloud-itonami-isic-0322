import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logPondStockUpdate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    averageWeightGrams: {
      displayName: 'AverageWeightGrams';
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
    facilityZone: {
      displayName: 'FacilityZone';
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
    lastStockingDate: {
      displayName: 'LastStockingDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    pondName: {
      displayName: 'PondName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stockCount: {
      displayName: 'StockCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    surfaceAreaSquareMeters: {
      displayName: 'SurfaceAreaSquareMeters';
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
   * Record a stock count or weight change for a pond, updating stockCount and averageWeightGrams.
   */
  export interface Params {
    readonly averageWeightGrams?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityZone: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastStockingDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly pondName: ActionParam.PrimitiveType<'string'>;

    readonly stockCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly surfaceAreaSquareMeters: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a stock count or weight change for a pond, updating stockCount and averageWeightGrams.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logPondStockUpdate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logPondStockUpdate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a stock count or weight change for a pond, updating stockCount and averageWeightGrams.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [averageWeightGrams]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} facilityZone
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastStockingDate]
 * @param {ActionParam.PrimitiveType<"string">} pondName
 * @param {ActionParam.PrimitiveType<"integer">} [stockCount]
 * @param {ActionParam.PrimitiveType<"double">} surfaceAreaSquareMeters
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logPondStockUpdate extends ActionDefinition<logPondStockUpdate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logPondStockUpdate';
    description: 'Record a stock count or weight change for a pond, updating stockCount and averageWeightGrams.';
    displayName: 'Log Pond Stock Update';
    modifiedEntities: {
      PondRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logPondStockUpdate.ParamsDefinition;
    rid: 'ri.action.log-pond-stock-update';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-pond-stock-update';

    signatures: logPondStockUpdate.Signatures;
  };
  apiName: 'logPondStockUpdate';
  type: 'action';
  unsanitizedApiName: 'log-pond-stock-update';
  osdkMetadata: typeof $osdkMetadata;
}

export const logPondStockUpdate: logPondStockUpdate = {
  apiName: 'logPondStockUpdate',
  type: 'action',
  unsanitizedApiName: 'log-pond-stock-update',
  osdkMetadata: $osdkMetadata,
};
