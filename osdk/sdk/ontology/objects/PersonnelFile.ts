import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PositionRecord } from './PositionRecord.js';
import type { OnboardingRequest } from './OnboardingRequest.js';
import type { BackgroundCheckRecord } from './BackgroundCheckRecord.js';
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

export namespace PersonnelFile {
  export type PropertyKeys =
    | 'activeFlag'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'kyushaBi'
    | 'nyushaBi'
    | 'shainId'
    | 'shimei'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly personnelFile: $SingleLinkAccessor<OnboardingRequest>;
    readonly personnelFileRef5: $SingleLinkAccessor<BackgroundCheckRecord>;
    readonly personnelFiles: PositionRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActiveFlag'
     */
    readonly activeFlag: $PropType['boolean'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KyushaBi'
     */
    readonly kyushaBi: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NyushaBi'
     */
    readonly nyushaBi: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShainId'
     */
    readonly shainId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Shimei'
     */
    readonly shimei: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PersonnelFile, PersonnelFile.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PersonnelFile.Props = keyof PersonnelFile.Props,
  > = $Osdk.Instance<PersonnelFile, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PersonnelFile.Props = keyof PersonnelFile.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PersonnelFile extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PersonnelFile';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PersonnelFile.ObjectSet;
    props: PersonnelFile.Props;
    linksType: PersonnelFile.Links;
    strictProps: PersonnelFile.StrictProps;
    requiredProps: 'entityId';
    apiName: 'PersonnelFile';
    description: 'A personnel record for an individual employee containing identity, position, and compliance data.';
    displayName: 'Personnel File';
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
      personnelFile: $ObjectMetadata.Link<OnboardingRequest, false>;
      personnelFileRef5: $ObjectMetadata.Link<BackgroundCheckRecord, false>;
      personnelFiles: $ObjectMetadata.Link<PositionRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActiveFlag'
       */
      activeFlag: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KyushaBi'
       */
      kyushaBi: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NyushaBi'
       */
      nyushaBi: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShainId'
       */
      shainId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Shimei'
       */
      shimei: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.PersonnelFile';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const PersonnelFile = {
  type: 'object',
  apiName: 'PersonnelFile',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PersonnelFile',
  },
} satisfies PersonnelFile & { internalDoNotUseMetadata: { rid: string } } as PersonnelFile;
