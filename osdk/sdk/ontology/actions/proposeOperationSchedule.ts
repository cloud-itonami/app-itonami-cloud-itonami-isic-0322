import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeOperationSchedule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalStatus: {
      displayName: 'ApprovalStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effect: {
      displayName: 'Effect';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    estimatedDurationMinutes: {
      displayName: 'EstimatedDurationMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    operationType: {
      displayName: 'OperationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedBy: {
      displayName: 'ProposedBy';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proposedStartTime: {
      displayName: 'ProposedStartTime';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Submit a proposed feeding, water-exchange, or harvest schedule for human approval.
   */
  export interface Params {
    readonly approvalStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effect?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedDurationMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operationType: ActionParam.PrimitiveType<'string'>;

    readonly proposedBy?: ActionParam.PrimitiveType<'string'> | null;

    readonly proposedStartTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a proposed feeding, water-exchange, or harvest schedule for human approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeOperationSchedule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeOperationSchedule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a proposed feeding, water-exchange, or harvest schedule for human approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [approvalStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [effect]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} estimatedDurationMinutes
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} operationType
 * @param {ActionParam.PrimitiveType<"string">} [proposedBy]
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedStartTime
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeOperationSchedule extends ActionDefinition<proposeOperationSchedule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeOperationSchedule';
    description: 'Submit a proposed feeding, water-exchange, or harvest schedule for human approval.';
    displayName: 'Propose Operation Schedule';
    modifiedEntities: {
      OperationSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeOperationSchedule.ParamsDefinition;
    rid: 'ri.action.propose-operation-schedule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-operation-schedule';

    signatures: proposeOperationSchedule.Signatures;
  };
  apiName: 'proposeOperationSchedule';
  type: 'action';
  unsanitizedApiName: 'propose-operation-schedule';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeOperationSchedule: proposeOperationSchedule = {
  apiName: 'proposeOperationSchedule',
  type: 'action',
  unsanitizedApiName: 'propose-operation-schedule',
  osdkMetadata: $osdkMetadata,
};
