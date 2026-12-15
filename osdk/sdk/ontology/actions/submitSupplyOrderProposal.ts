import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitSupplyOrderProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    estimatedCostYen: {
      displayName: 'EstimatedCostYen';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    itemCategory: {
      displayName: 'ItemCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    itemName: {
      displayName: 'ItemName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedAt: {
      displayName: 'ProposedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    unitOfMeasure: {
      displayName: 'UnitOfMeasure';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Create a procurement proposal for feed, fingerlings, or equipment.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedCostYen?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly itemCategory: ActionParam.PrimitiveType<'string'>;

    readonly itemName: ActionParam.PrimitiveType<'string'>;

    readonly proposedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly quantity: ActionParam.PrimitiveType<'integer'>;

    readonly unitOfMeasure?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a procurement proposal for feed, fingerlings, or equipment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitSupplyOrderProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitSupplyOrderProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a procurement proposal for feed, fingerlings, or equipment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} [estimatedCostYen]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} itemCategory
 * @param {ActionParam.PrimitiveType<"string">} itemName
 * @param {ActionParam.PrimitiveType<"timestamp">} [proposedAt]
 * @param {ActionParam.PrimitiveType<"integer">} quantity
 * @param {ActionParam.PrimitiveType<"string">} [unitOfMeasure]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitSupplyOrderProposal extends ActionDefinition<submitSupplyOrderProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitSupplyOrderProposal';
    description: 'Create a procurement proposal for feed, fingerlings, or equipment.';
    displayName: 'Submit Supply Order Proposal';
    modifiedEntities: {
      SupplyOrderProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: submitSupplyOrderProposal.ParamsDefinition;
    rid: 'ri.action.submit-supply-order-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-supply-order-proposal';

    signatures: submitSupplyOrderProposal.Signatures;
  };
  apiName: 'submitSupplyOrderProposal';
  type: 'action';
  unsanitizedApiName: 'submit-supply-order-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitSupplyOrderProposal: submitSupplyOrderProposal = {
  apiName: 'submitSupplyOrderProposal',
  type: 'action',
  unsanitizedApiName: 'submit-supply-order-proposal',
  osdkMetadata: $osdkMetadata,
};
