import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WaterQualityReading } from './WaterQualityReading.js';
import type { HealthConcernFlag } from './HealthConcernFlag.js';
import type { OperationSchedule } from './OperationSchedule.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace PondRecord {
  export type PropertyKeys =
    | 'averageWeightGrams'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'facilityZone'
    | 'governanceStatus'
    | 'lastStockingDate'
    | 'pondName'
    | 'stockCount'
    | 'surfaceAreaSquareMeters'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly healthConcernFlags: HealthConcernFlag.ObjectSet;
    readonly operationSchedules: OperationSchedule.ObjectSet;
    readonly waterQualityReadings: WaterQualityReading.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AverageWeightGrams'
     */
    readonly averageWeightGrams: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FacilityZone'
     */
    readonly facilityZone: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastStockingDate'
     */
    readonly lastStockingDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PondName'
     */
    readonly pondName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StockCount'
     */
    readonly stockCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SurfaceAreaSquareMeters'
     */
    readonly surfaceAreaSquareMeters: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PondRecord, PondRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PondRecord.Props = keyof PondRecord.Props,
  > = $Osdk.Instance<PondRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PondRecord.Props = keyof PondRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PondRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PondRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PondRecord.ObjectSet;
    props: PondRecord.Props;
    linksType: PondRecord.Links;
    strictProps: PondRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'PondRecord';
    description: 'A registered pond, tank, or raceway within the freshwater aquaculture facility, holding stock and water-quality data.';
    displayName: 'Pond Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      healthConcernFlags: $ObjectMetadata.Link<HealthConcernFlag, true>;
      operationSchedules: $ObjectMetadata.Link<OperationSchedule, true>;
      waterQualityReadings: $ObjectMetadata.Link<WaterQualityReading, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AverageWeightGrams'
       */
      averageWeightGrams: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FacilityZone'
       */
      facilityZone: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastStockingDate'
       */
      lastStockingDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PondName'
       */
      pondName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StockCount'
       */
      stockCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SurfaceAreaSquareMeters'
       */
      surfaceAreaSquareMeters: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PondRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const PondRecord = {
  type: 'object',
  apiName: 'PondRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PondRecord',
  },
} satisfies PondRecord & { internalDoNotUseMetadata: { rid: string } } as PondRecord;
