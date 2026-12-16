import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateCapacityForecast {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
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
    forecastHorizonDays: {
      displayName: 'ForecastHorizonDays';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    generatedTimestamp: {
      displayName: 'GeneratedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    predictedAverageUtilization: {
      displayName: 'PredictedAverageUtilization';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    predictedPeakNodes: {
      displayName: 'PredictedPeakNodes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Generates a new capacity forecast for a compute cluster based on historical workload data and growth trends.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly confidenceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly forecastHorizonDays: ActionParam.PrimitiveType<'integer'>;

    readonly generatedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly predictedAverageUtilization: ActionParam.PrimitiveType<'double'>;

    readonly predictedPeakNodes: ActionParam.PrimitiveType<'integer'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates a new capacity forecast for a compute cluster based on historical workload data and growth trends.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateCapacityForecast.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateCapacityForecast.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generates a new capacity forecast for a compute cluster based on historical workload data and growth trends.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"double">} [confidenceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} forecastHorizonDays
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} predictedAverageUtilization
 * @param {ActionParam.PrimitiveType<"integer">} predictedPeakNodes
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateCapacityForecast extends ActionDefinition<generateCapacityForecast.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateCapacityForecast';
    description: 'Generates a new capacity forecast for a compute cluster based on historical workload data and growth trends.';
    displayName: 'Generate Capacity Forecast';
    modifiedEntities: {
      CapacityForecast: {
        created: true;
        modified: false;
      };
    };
    parameters: generateCapacityForecast.ParamsDefinition;
    rid: 'ri.action.generate-capacity-forecast';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-capacity-forecast';

    signatures: generateCapacityForecast.Signatures;
  };
  apiName: 'generateCapacityForecast';
  type: 'action';
  unsanitizedApiName: 'generate-capacity-forecast';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateCapacityForecast: generateCapacityForecast = {
  apiName: 'generateCapacityForecast',
  type: 'action',
  unsanitizedApiName: 'generate-capacity-forecast',
  osdkMetadata: $osdkMetadata,
};
