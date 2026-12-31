/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

export interface ListProjectsParams {
  /**
   * Maximum number of items to return (1-100, default 50).
   * @min 1
   * @max 100
   */
  limit?: number;
  /** Opaque continuation cursor from a previous response. Send it together with limit. */
  cursor?: string;
}

export interface ListProjectsData {
  items: {
    id: string;
    name: string;
    /** @format date-time */
    createdAt: string;
    /** @format date-time */
    updatedAt: string;
  }[];
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  total: number;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  limit: number;
  nextCursor: string | null;
}

export type ListProjectsError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

export interface SaveProjectPayload {
  id?: string;
  name: string;
}

export interface SaveProjectData {
  id: string;
  name: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

export type SaveProjectError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

export interface GetProjectParams {
  id: string;
}

export interface GetProjectData {
  id: string;
  name: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

export type GetProjectError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

export interface DeleteProjectParams {
  id: string;
}

export type DeleteProjectData = any;

export type DeleteProjectError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

export interface ListAppsParams {
  /**
   * Maximum number of items to return (1-100, default 50).
   * @min 1
   * @max 100
   */
  limit?: number;
  /** Opaque continuation cursor from a previous response. Send it together with limit. */
  cursor?: string;
  projectId?: string;
}

export interface ListAppsData {
  items: {
    id: string;
    name: string;
    appType: string;
    projectId: string;
    sourceType: string;
    buildMethod: string;
    containerImageSource?: string | null;
    containerRegistryUsername?: string | null;
    containerRegistryPassword?: string | null;
    containerCommand?: string | null;
    containerArgs?: string | null;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    securityContextRunAsUser?: number | null;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    securityContextRunAsGroup?: number | null;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    securityContextFsGroup?: number | null;
    securityContextPrivileged?: boolean | null;
    gitUrl?: string | null;
    gitBranch?: string | null;
    gitUsername?: string | null;
    gitToken?: string | null;
    dockerfilePath: string;
    framework?: string | null;
    installCommand?: string | null;
    buildCommand?: string | null;
    runCommand?: string | null;
    rootDirectory?: string | null;
    outputDirectory?: string | null;
    nodeVersion?: string | null;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    replicas: number;
    envVars: string;
    buildArgs: string;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    memoryReservation?: number | null;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    memoryLimit?: number | null;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    cpuReservation?: number | null;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    cpuLimit?: number | null;
    webhookId?: string | null;
    useNetworkPolicy: boolean;
    healthChechHttpGetPath?: string | null;
    healthCheckHttpScheme?: string | null;
    healthCheckHttpHeadersJson?: string | null;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    healthCheckHttpPort?: number | null;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    healthCheckPeriodSeconds: number;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    healthCheckTimeoutSeconds: number;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    healthCheckFailureThreshold: number;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    healthCheckTcpPort?: number | null;
    /** @format date-time */
    createdAt: string;
    /** @format date-time */
    updatedAt: string;
    project: {
      id: string;
      name: string;
      /** @format date-time */
      createdAt: string;
      /** @format date-time */
      updatedAt: string;
    };
    appDomains: {
      id: string;
      hostname: string;
      /**
       * @min -9007199254740991
       * @max 9007199254740991
       */
      port: number;
      useSsl: boolean;
      redirectHttps: boolean;
      appId: string;
      /** @format date-time */
      createdAt: string;
      /** @format date-time */
      updatedAt: string;
    }[];
    appNodePorts: {
      id: string;
      appId: string;
      /**
       * @min -9007199254740991
       * @max 9007199254740991
       */
      port: number;
      /**
       * @min -9007199254740991
       * @max 9007199254740991
       */
      nodePort: number;
      protocol: string;
      /** @format date-time */
      createdAt: string;
      /** @format date-time */
      updatedAt: string;
    }[];
    appFileMounts: {
      id: string;
      containerMountPath: string;
      content: string;
      appId: string;
      /** @format date-time */
      createdAt: string;
      /** @format date-time */
      updatedAt: string;
    }[];
    appVolumes: {
      id: string;
      containerMountPath: string;
      /**
       * @min -9007199254740991
       * @max 9007199254740991
       */
      size: number;
      accessMode: string;
      storageClassName: string;
      shareWithOtherApps: boolean;
      sharedVolumeId?: string | null;
      appId: string;
      /** @format date-time */
      createdAt: string;
      /** @format date-time */
      updatedAt: string;
    }[];
    appBasicAuths: {
      id: string;
      username: string;
      password: string;
      appId: string;
      /** @format date-time */
      createdAt: string;
      /** @format date-time */
      updatedAt: string;
    }[];
    appNetworkPolicy?: {
      id: string;
      appId: string;
      allowInternetAccess: boolean;
      allowTraefikAccess: boolean;
      /** @format date-time */
      createdAt: string;
      /** @format date-time */
      updatedAt: string;
      rules: {
        id: string;
        appNetworkPolicyId: string;
        type: string;
        targetAppId?: string | null;
        targetAgentId?: string | null;
        /**
         * @min -9007199254740991
         * @max 9007199254740991
         */
        port: number;
        protocol: string;
        /** @format date-time */
        createdAt: string;
        /** @format date-time */
        updatedAt: string;
        targetApp?: {
          id: string;
          name: string;
          projectId: string;
        };
        targetAgent?: {
          id: string;
          name: string;
          projectId: string;
        };
      }[];
    };
  }[];
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  total: number;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  limit: number;
  nextCursor: string | null;
}

export type ListAppsError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

export interface SaveAppPayload {
  id?: string;
  name: string;
  appType: string;
  projectId: string;
  sourceType: string;
  buildMethod: string;
  containerImageSource?: string | null;
  containerRegistryUsername?: string | null;
  containerRegistryPassword?: string | null;
  containerCommand?: string | null;
  containerArgs?: string | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  securityContextRunAsUser?: number | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  securityContextRunAsGroup?: number | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  securityContextFsGroup?: number | null;
  securityContextPrivileged?: boolean | null;
  gitUrl?: string | null;
  gitBranch?: string | null;
  gitUsername?: string | null;
  gitToken?: string | null;
  dockerfilePath: string;
  framework?: string | null;
  installCommand?: string | null;
  buildCommand?: string | null;
  runCommand?: string | null;
  rootDirectory?: string | null;
  outputDirectory?: string | null;
  nodeVersion?: string | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  replicas: number;
  envVars: string;
  buildArgs: string;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  memoryReservation?: number | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  memoryLimit?: number | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  cpuReservation?: number | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  cpuLimit?: number | null;
  webhookId?: string | null;
  useNetworkPolicy: boolean;
  healthChechHttpGetPath?: string | null;
  healthCheckHttpScheme?: string | null;
  healthCheckHttpHeadersJson?: string | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  healthCheckHttpPort?: number | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  healthCheckPeriodSeconds: number;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  healthCheckTimeoutSeconds: number;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  healthCheckFailureThreshold: number;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  healthCheckTcpPort?: number | null;
  ingressNetworkPolicy?: any;
  egressNetworkPolicy?: any;
  networkPolicyMode?: any;
  appPorts?: any;
  appDomains: {
    id?: string;
    hostname: string;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    port: number;
    useSsl: boolean;
    redirectHttps: boolean;
  }[];
  appNodePorts: {
    id?: string;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    port: number;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    nodePort: number;
    protocol: string;
  }[];
  appFileMounts: {
    id?: string;
    containerMountPath: string;
    content: string;
  }[];
  appVolumes: {
    id?: string;
    containerMountPath: string;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    size: number;
    accessMode: string;
    storageClassName: string;
    shareWithOtherApps: boolean;
    sharedVolumeId?: string | null;
  }[];
  appBasicAuths: {
    id?: string;
    username: string;
    password: string;
  }[];
  appNetworkPolicy: {
    allowInternetAccess: boolean;
    /** @default false */
    allowTraefikAccess: boolean;
    id?: string;
    rules: {
      type: string;
      targetAppId?: string | null;
      targetAgentId?: string | null;
      /**
       * @min -9007199254740991
       * @max 9007199254740991
       */
      port: number;
      protocol: string;
      id?: string;
    }[];
  };
}

export interface SaveAppData {
  id: string;
  name: string;
  appType: string;
  projectId: string;
  sourceType: string;
  buildMethod: string;
  containerImageSource?: string | null;
  containerRegistryUsername?: string | null;
  containerRegistryPassword?: string | null;
  containerCommand?: string | null;
  containerArgs?: string | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  securityContextRunAsUser?: number | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  securityContextRunAsGroup?: number | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  securityContextFsGroup?: number | null;
  securityContextPrivileged?: boolean | null;
  gitUrl?: string | null;
  gitBranch?: string | null;
  gitUsername?: string | null;
  gitToken?: string | null;
  dockerfilePath: string;
  framework?: string | null;
  installCommand?: string | null;
  buildCommand?: string | null;
  runCommand?: string | null;
  rootDirectory?: string | null;
  outputDirectory?: string | null;
  nodeVersion?: string | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  replicas: number;
  envVars: string;
  buildArgs: string;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  memoryReservation?: number | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  memoryLimit?: number | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  cpuReservation?: number | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  cpuLimit?: number | null;
  webhookId?: string | null;
  useNetworkPolicy: boolean;
  healthChechHttpGetPath?: string | null;
  healthCheckHttpScheme?: string | null;
  healthCheckHttpHeadersJson?: string | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  healthCheckHttpPort?: number | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  healthCheckPeriodSeconds: number;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  healthCheckTimeoutSeconds: number;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  healthCheckFailureThreshold: number;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  healthCheckTcpPort?: number | null;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  project: {
    id: string;
    name: string;
    /** @format date-time */
    createdAt: string;
    /** @format date-time */
    updatedAt: string;
  };
  appDomains: {
    id: string;
    hostname: string;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    port: number;
    useSsl: boolean;
    redirectHttps: boolean;
    appId: string;
    /** @format date-time */
    createdAt: string;
    /** @format date-time */
    updatedAt: string;
  }[];
  appNodePorts: {
    id: string;
    appId: string;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    port: number;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    nodePort: number;
    protocol: string;
    /** @format date-time */
    createdAt: string;
    /** @format date-time */
    updatedAt: string;
  }[];
  appFileMounts: {
    id: string;
    containerMountPath: string;
    content: string;
    appId: string;
    /** @format date-time */
    createdAt: string;
    /** @format date-time */
    updatedAt: string;
  }[];
  appVolumes: {
    id: string;
    containerMountPath: string;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    size: number;
    accessMode: string;
    storageClassName: string;
    shareWithOtherApps: boolean;
    sharedVolumeId?: string | null;
    appId: string;
    /** @format date-time */
    createdAt: string;
    /** @format date-time */
    updatedAt: string;
  }[];
  appBasicAuths: {
    id: string;
    username: string;
    password: string;
    appId: string;
    /** @format date-time */
    createdAt: string;
    /** @format date-time */
    updatedAt: string;
  }[];
  appNetworkPolicy?: {
    id: string;
    appId: string;
    allowInternetAccess: boolean;
    allowTraefikAccess: boolean;
    /** @format date-time */
    createdAt: string;
    /** @format date-time */
    updatedAt: string;
    rules: {
      id: string;
      appNetworkPolicyId: string;
      type: string;
      targetAppId?: string | null;
      targetAgentId?: string | null;
      /**
       * @min -9007199254740991
       * @max 9007199254740991
       */
      port: number;
      protocol: string;
      /** @format date-time */
      createdAt: string;
      /** @format date-time */
      updatedAt: string;
      targetApp?: {
        id: string;
        name: string;
        projectId: string;
      };
      targetAgent?: {
        id: string;
        name: string;
        projectId: string;
      };
    }[];
  };
}

export type SaveAppError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

export interface GetAppParams {
  appId: string;
}

export interface GetAppData {
  id: string;
  name: string;
  appType: string;
  projectId: string;
  sourceType: string;
  buildMethod: string;
  containerImageSource?: string | null;
  containerRegistryUsername?: string | null;
  containerRegistryPassword?: string | null;
  containerCommand?: string | null;
  containerArgs?: string | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  securityContextRunAsUser?: number | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  securityContextRunAsGroup?: number | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  securityContextFsGroup?: number | null;
  securityContextPrivileged?: boolean | null;
  gitUrl?: string | null;
  gitBranch?: string | null;
  gitUsername?: string | null;
  gitToken?: string | null;
  dockerfilePath: string;
  framework?: string | null;
  installCommand?: string | null;
  buildCommand?: string | null;
  runCommand?: string | null;
  rootDirectory?: string | null;
  outputDirectory?: string | null;
  nodeVersion?: string | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  replicas: number;
  envVars: string;
  buildArgs: string;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  memoryReservation?: number | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  memoryLimit?: number | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  cpuReservation?: number | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  cpuLimit?: number | null;
  webhookId?: string | null;
  useNetworkPolicy: boolean;
  healthChechHttpGetPath?: string | null;
  healthCheckHttpScheme?: string | null;
  healthCheckHttpHeadersJson?: string | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  healthCheckHttpPort?: number | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  healthCheckPeriodSeconds: number;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  healthCheckTimeoutSeconds: number;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  healthCheckFailureThreshold: number;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  healthCheckTcpPort?: number | null;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  project: {
    id: string;
    name: string;
    /** @format date-time */
    createdAt: string;
    /** @format date-time */
    updatedAt: string;
  };
  appDomains: {
    id: string;
    hostname: string;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    port: number;
    useSsl: boolean;
    redirectHttps: boolean;
    appId: string;
    /** @format date-time */
    createdAt: string;
    /** @format date-time */
    updatedAt: string;
  }[];
  appNodePorts: {
    id: string;
    appId: string;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    port: number;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    nodePort: number;
    protocol: string;
    /** @format date-time */
    createdAt: string;
    /** @format date-time */
    updatedAt: string;
  }[];
  appFileMounts: {
    id: string;
    containerMountPath: string;
    content: string;
    appId: string;
    /** @format date-time */
    createdAt: string;
    /** @format date-time */
    updatedAt: string;
  }[];
  appVolumes: {
    id: string;
    containerMountPath: string;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    size: number;
    accessMode: string;
    storageClassName: string;
    shareWithOtherApps: boolean;
    sharedVolumeId?: string | null;
    appId: string;
    /** @format date-time */
    createdAt: string;
    /** @format date-time */
    updatedAt: string;
  }[];
  appBasicAuths: {
    id: string;
    username: string;
    password: string;
    appId: string;
    /** @format date-time */
    createdAt: string;
    /** @format date-time */
    updatedAt: string;
  }[];
  appNetworkPolicy?: {
    id: string;
    appId: string;
    allowInternetAccess: boolean;
    allowTraefikAccess: boolean;
    /** @format date-time */
    createdAt: string;
    /** @format date-time */
    updatedAt: string;
    rules: {
      id: string;
      appNetworkPolicyId: string;
      type: string;
      targetAppId?: string | null;
      targetAgentId?: string | null;
      /**
       * @min -9007199254740991
       * @max 9007199254740991
       */
      port: number;
      protocol: string;
      /** @format date-time */
      createdAt: string;
      /** @format date-time */
      updatedAt: string;
      targetApp?: {
        id: string;
        name: string;
        projectId: string;
      };
      targetAgent?: {
        id: string;
        name: string;
        projectId: string;
      };
    }[];
  };
}

export type GetAppError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

export interface GetAppLogsParams {
  /**
   * @exclusiveMin 0
   * @max 5000
   * @default 200
   */
  lines: number;
  appId: string;
}

export interface GetAppLogsData {
  appId: string;
  /**
   * @exclusiveMin 0
   * @max 9007199254740991
   */
  lines: number;
  logs: {
    podName: string;
    containerName: string;
    logs: string;
  }[];
}

export type GetAppLogsError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

export interface RunAppCommandPayload {
  /** @minLength 1 */
  command: string;
  /** @minLength 1 */
  cwd?: string;
  /**
   * @exclusiveMin 0
   * @max 3600
   * @default 120
   */
  timeoutSec?: number;
  env?: Partial<Record<string, string>>;
}

export interface RunAppCommandParams {
  appId: string;
}

export interface RunAppCommandData {
  stdout: string;
  stderr: string;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  exitCode: number;
}

export type RunAppCommandError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

export interface DeleteAppParams {
  id: string;
}

export type DeleteAppData = any;

export type DeleteAppError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

export interface ListAgentsParams {
  /**
   * Maximum number of items to return (1-100, default 50).
   * @min 1
   * @max 100
   */
  limit?: number;
  /** Opaque continuation cursor from a previous response. Send it together with limit. */
  cursor?: string;
  projectId?: string;
}

export interface ListAgentsData {
  items: {
    id: string;
    name: string;
    projectId: string;
    llmGatewayId: string;
    modelAlias: string[];
    sourceType: string;
    buildMethod: string;
    containerImageSource?: string | null;
    containerRegistryUsername?: string | null;
    containerRegistryPassword?: string | null;
    gitUrl?: string | null;
    gitBranch?: string | null;
    gitUsername?: string | null;
    gitToken?: string | null;
    dockerfilePath: string;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    cpuRequest?: number | null;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    cpuLimit?: number | null;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    memoryRequest?: number | null;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    memoryLimit?: number | null;
    encryptedEnvVars?: string | null;
    containerCommand?: string | null;
    containerArgs?: string | null;
    workingDir?: string | null;
    runtimeClassName?: string | null;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    warmPoolReplicas: number;
    deployFileBrowser: boolean;
    healthChechHttpGetPath?: string | null;
    healthCheckHttpScheme?: string | null;
    healthCheckHttpHeadersJson?: string | null;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    healthCheckHttpPort?: number | null;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    healthCheckPeriodSeconds: number;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    healthCheckTimeoutSeconds: number;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    healthCheckFailureThreshold: number;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    healthCheckTcpPort?: number | null;
    /** @format date-time */
    createdAt: string;
    /** @format date-time */
    updatedAt: string;
    project: {
      id: string;
      name: string;
      /** @format date-time */
      createdAt: string;
      /** @format date-time */
      updatedAt: string;
    };
    llmGateway: {
      id: string;
      name: string;
      baseUrl: string;
      encryptedAdminKey: string;
      /** @format date-time */
      createdAt: string;
      /** @format date-time */
      updatedAt: string;
    };
    agentDomains: {
      id: string;
      hostname: string;
      useSsl: boolean;
      redirectHttps: boolean;
      /**
       * @min -9007199254740991
       * @max 9007199254740991
       */
      port: number;
      agentId: string;
      /** @format date-time */
      createdAt: string;
      /** @format date-time */
      updatedAt: string;
    }[];
    agentVolumes: {
      id: string;
      containerMountPath: string;
      /**
       * @min -9007199254740991
       * @max 9007199254740991
       */
      size: number;
      volumeType: string;
      accessMode: string;
      storageClassName: string;
      agentId: string;
      /** @format date-time */
      createdAt: string;
      /** @format date-time */
      updatedAt: string;
    }[];
    agentFileMounts: {
      id: string;
      containerMountPath: string;
      content: string;
      agentId: string;
      /** @format date-time */
      createdAt: string;
      /** @format date-time */
      updatedAt: string;
    }[];
    agentGitSshKey?: {
      id: string;
      agentId: string;
      publicKey: string;
      encryptedPrivateKey: string;
      /** @format date-time */
      createdAt: string;
      /** @format date-time */
      updatedAt: string;
    };
    agentNetworkPolicy?: {
      id: string;
      agentId: string;
      allowInternetAccess: boolean;
      allowTraefikAccess: boolean;
      /** @format date-time */
      createdAt: string;
      /** @format date-time */
      updatedAt: string;
      rules: {
        id: string;
        agentNetworkPolicyId: string;
        type: string;
        targetAppId: string;
        /**
         * @min -9007199254740991
         * @max 9007199254740991
         */
        port: number;
        protocol: string;
        /** @format date-time */
        createdAt: string;
        /** @format date-time */
        updatedAt: string;
        targetApp: {
          id: string;
          name: string;
          projectId: string;
        };
      }[];
    };
  }[];
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  total: number;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  limit: number;
  nextCursor: string | null;
}

export type ListAgentsError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

export interface SaveAgentPayload {
  id?: string;
  name: string;
  projectId: string;
  llmGatewayId: string;
  modelAlias: string[];
  sourceType: string;
  buildMethod: string;
  containerImageSource?: string | null;
  containerRegistryUsername?: string | null;
  containerRegistryPassword?: string | null;
  gitUrl?: string | null;
  gitBranch?: string | null;
  gitUsername?: string | null;
  gitToken?: string | null;
  dockerfilePath: string;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  cpuRequest?: number | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  cpuLimit?: number | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  memoryRequest?: number | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  memoryLimit?: number | null;
  encryptedEnvVars?: string | null;
  containerCommand?: string | null;
  containerArgs?: string | null;
  workingDir?: string | null;
  runtimeClassName?: string | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  warmPoolReplicas: number;
  deployFileBrowser: boolean;
  healthChechHttpGetPath?: string | null;
  healthCheckHttpScheme?: string | null;
  healthCheckHttpHeadersJson?: string | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  healthCheckHttpPort?: number | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  healthCheckPeriodSeconds: number;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  healthCheckTimeoutSeconds: number;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  healthCheckFailureThreshold: number;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  healthCheckTcpPort?: number | null;
  agentDomains: {
    id?: string;
    hostname: string;
    useSsl: boolean;
    redirectHttps: boolean;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    port: number;
  }[];
  agentVolumes: {
    /** @minLength 1 */
    containerMountPath: string;
    size: any;
    /**
     * @minLength 1
     * @default "longhorn"
     */
    storageClassName: string;
    volumeType?: string;
    accessMode?: string;
    id?: string;
  }[];
  agentFileMounts: {
    id?: string;
    containerMountPath: string;
    content: string;
  }[];
  agentNetworkPolicy: {
    id?: string;
    /** @default true */
    allowInternetAccess: boolean;
    /** @default false */
    allowTraefikAccess: boolean;
    rules: {
      id?: string;
      /** @default "EGRESS" */
      type: string;
      targetAppId: string;
      /**
       * @min -9007199254740991
       * @max 9007199254740991
       * @default 443
       */
      port: number;
      /** @default "TCP" */
      protocol: string;
    }[];
  };
}

export interface SaveAgentData {
  id: string;
  name: string;
  projectId: string;
  llmGatewayId: string;
  modelAlias: string[];
  sourceType: string;
  buildMethod: string;
  containerImageSource?: string | null;
  containerRegistryUsername?: string | null;
  containerRegistryPassword?: string | null;
  gitUrl?: string | null;
  gitBranch?: string | null;
  gitUsername?: string | null;
  gitToken?: string | null;
  dockerfilePath: string;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  cpuRequest?: number | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  cpuLimit?: number | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  memoryRequest?: number | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  memoryLimit?: number | null;
  encryptedEnvVars?: string | null;
  containerCommand?: string | null;
  containerArgs?: string | null;
  workingDir?: string | null;
  runtimeClassName?: string | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  warmPoolReplicas: number;
  deployFileBrowser: boolean;
  healthChechHttpGetPath?: string | null;
  healthCheckHttpScheme?: string | null;
  healthCheckHttpHeadersJson?: string | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  healthCheckHttpPort?: number | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  healthCheckPeriodSeconds: number;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  healthCheckTimeoutSeconds: number;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  healthCheckFailureThreshold: number;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  healthCheckTcpPort?: number | null;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  project: {
    id: string;
    name: string;
    /** @format date-time */
    createdAt: string;
    /** @format date-time */
    updatedAt: string;
  };
  llmGateway: {
    id: string;
    name: string;
    baseUrl: string;
    encryptedAdminKey: string;
    /** @format date-time */
    createdAt: string;
    /** @format date-time */
    updatedAt: string;
  };
  agentDomains: {
    id: string;
    hostname: string;
    useSsl: boolean;
    redirectHttps: boolean;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    port: number;
    agentId: string;
    /** @format date-time */
    createdAt: string;
    /** @format date-time */
    updatedAt: string;
  }[];
  agentVolumes: {
    id: string;
    containerMountPath: string;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    size: number;
    volumeType: string;
    accessMode: string;
    storageClassName: string;
    agentId: string;
    /** @format date-time */
    createdAt: string;
    /** @format date-time */
    updatedAt: string;
  }[];
  agentFileMounts: {
    id: string;
    containerMountPath: string;
    content: string;
    agentId: string;
    /** @format date-time */
    createdAt: string;
    /** @format date-time */
    updatedAt: string;
  }[];
  agentGitSshKey?: {
    id: string;
    agentId: string;
    publicKey: string;
    encryptedPrivateKey: string;
    /** @format date-time */
    createdAt: string;
    /** @format date-time */
    updatedAt: string;
  };
  agentNetworkPolicy?: {
    id: string;
    agentId: string;
    allowInternetAccess: boolean;
    allowTraefikAccess: boolean;
    /** @format date-time */
    createdAt: string;
    /** @format date-time */
    updatedAt: string;
    rules: {
      id: string;
      agentNetworkPolicyId: string;
      type: string;
      targetAppId: string;
      /**
       * @min -9007199254740991
       * @max 9007199254740991
       */
      port: number;
      protocol: string;
      /** @format date-time */
      createdAt: string;
      /** @format date-time */
      updatedAt: string;
      targetApp: {
        id: string;
        name: string;
        projectId: string;
      };
    }[];
  };
}

export type SaveAgentError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

export interface GetAgentParams {
  agentId: string;
}

export interface GetAgentData {
  id: string;
  name: string;
  projectId: string;
  llmGatewayId: string;
  modelAlias: string[];
  sourceType: string;
  buildMethod: string;
  containerImageSource?: string | null;
  containerRegistryUsername?: string | null;
  containerRegistryPassword?: string | null;
  gitUrl?: string | null;
  gitBranch?: string | null;
  gitUsername?: string | null;
  gitToken?: string | null;
  dockerfilePath: string;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  cpuRequest?: number | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  cpuLimit?: number | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  memoryRequest?: number | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  memoryLimit?: number | null;
  encryptedEnvVars?: string | null;
  containerCommand?: string | null;
  containerArgs?: string | null;
  workingDir?: string | null;
  runtimeClassName?: string | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  warmPoolReplicas: number;
  deployFileBrowser: boolean;
  healthChechHttpGetPath?: string | null;
  healthCheckHttpScheme?: string | null;
  healthCheckHttpHeadersJson?: string | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  healthCheckHttpPort?: number | null;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  healthCheckPeriodSeconds: number;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  healthCheckTimeoutSeconds: number;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  healthCheckFailureThreshold: number;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  healthCheckTcpPort?: number | null;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  project: {
    id: string;
    name: string;
    /** @format date-time */
    createdAt: string;
    /** @format date-time */
    updatedAt: string;
  };
  llmGateway: {
    id: string;
    name: string;
    baseUrl: string;
    encryptedAdminKey: string;
    /** @format date-time */
    createdAt: string;
    /** @format date-time */
    updatedAt: string;
  };
  agentDomains: {
    id: string;
    hostname: string;
    useSsl: boolean;
    redirectHttps: boolean;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    port: number;
    agentId: string;
    /** @format date-time */
    createdAt: string;
    /** @format date-time */
    updatedAt: string;
  }[];
  agentVolumes: {
    id: string;
    containerMountPath: string;
    /**
     * @min -9007199254740991
     * @max 9007199254740991
     */
    size: number;
    volumeType: string;
    accessMode: string;
    storageClassName: string;
    agentId: string;
    /** @format date-time */
    createdAt: string;
    /** @format date-time */
    updatedAt: string;
  }[];
  agentFileMounts: {
    id: string;
    containerMountPath: string;
    content: string;
    agentId: string;
    /** @format date-time */
    createdAt: string;
    /** @format date-time */
    updatedAt: string;
  }[];
  agentGitSshKey?: {
    id: string;
    agentId: string;
    publicKey: string;
    encryptedPrivateKey: string;
    /** @format date-time */
    createdAt: string;
    /** @format date-time */
    updatedAt: string;
  };
  agentNetworkPolicy?: {
    id: string;
    agentId: string;
    allowInternetAccess: boolean;
    allowTraefikAccess: boolean;
    /** @format date-time */
    createdAt: string;
    /** @format date-time */
    updatedAt: string;
    rules: {
      id: string;
      agentNetworkPolicyId: string;
      type: string;
      targetAppId: string;
      /**
       * @min -9007199254740991
       * @max 9007199254740991
       */
      port: number;
      protocol: string;
      /** @format date-time */
      createdAt: string;
      /** @format date-time */
      updatedAt: string;
      targetApp: {
        id: string;
        name: string;
        projectId: string;
      };
    }[];
  };
}

export type GetAgentError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

export interface DeleteAgentParams {
  agentId: string;
}

export type DeleteAgentData = any;

export type DeleteAgentError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

export interface DeployAgentParams {
  /** @default false */
  forceRebuild: boolean;
  agentId: string;
}

export interface DeployAgentData {
  deploymentId: string;
}

export type DeployAgentError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

export interface ListAgentSandboxesParams {
  /**
   * Maximum number of items to return (1-100, default 50).
   * @min 1
   * @max 100
   */
  limit?: number;
  /** Opaque continuation cursor from a previous response. Send it together with limit. */
  cursor?: string;
  agentId: string;
}

export interface ListAgentSandboxesData {
  items: {
    agentId: string;
    sandboxName: string;
    podName: string;
    namespace: string;
    status:
      | "UNKNOWN"
      | "BUILDING"
      | "ERROR"
      | "DEPLOYED"
      | "DEPLOYING"
      | "SHUTDOWN"
      | "SHUTTING_DOWN"
      | "SUSPENDED"
      | "PENDING";
    customTag: string | null;
    createdAt: string | null;
  }[];
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  total: number;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  limit: number;
  nextCursor: string | null;
}

export type ListAgentSandboxesError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

/** @default {} */
export interface StartAgentSandboxPayload {
  env?: Partial<Record<string, string>>;
  /**
   * @exclusiveMin 0
   * @max 1440
   */
  idleTimeoutMinutes?: number;
  /**
   * @minLength 1
   * @maxLength 63
   */
  customTag?: string;
}

export interface StartAgentSandboxParams {
  /**
   * @exclusiveMin 0
   * @max 900000
   * @default 300000
   */
  timeoutMs: number;
  agentId: string;
}

export interface StartAgentSandboxData {
  agentId: string;
  sandboxName: string;
  podName: string;
  namespace: string;
  status:
    | "UNKNOWN"
    | "BUILDING"
    | "ERROR"
    | "DEPLOYED"
    | "DEPLOYING"
    | "SHUTDOWN"
    | "SHUTTING_DOWN"
    | "SUSPENDED"
    | "PENDING";
  customTag: string | null;
  createdAt: string | null;
}

export type StartAgentSandboxError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

export interface ResumeAgentSandboxByTagPayload {
  /**
   * @minLength 1
   * @maxLength 63
   */
  customTag: string;
}

export interface ResumeAgentSandboxByTagParams {
  agentId: string;
}

export interface ResumeAgentSandboxByTagData {
  agentId: string;
  sandboxName: string;
  podName: string;
  namespace: string;
  status:
    | "UNKNOWN"
    | "BUILDING"
    | "ERROR"
    | "DEPLOYED"
    | "DEPLOYING"
    | "SHUTDOWN"
    | "SHUTTING_DOWN"
    | "SUSPENDED"
    | "PENDING";
  customTag: string | null;
  createdAt: string | null;
}

export type ResumeAgentSandboxByTagError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

export interface SuspendAgentSandboxParams {
  agentId: string;
  sandboxName: string;
}

export interface SuspendAgentSandboxData {
  agentId: string;
  sandboxName: string;
  podName: string;
  namespace: string;
  status:
    | "UNKNOWN"
    | "BUILDING"
    | "ERROR"
    | "DEPLOYED"
    | "DEPLOYING"
    | "SHUTDOWN"
    | "SHUTTING_DOWN"
    | "SUSPENDED"
    | "PENDING";
  customTag: string | null;
  createdAt: string | null;
}

export type SuspendAgentSandboxError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

export interface ResumeAgentSandboxParams {
  agentId: string;
  sandboxName: string;
}

export interface ResumeAgentSandboxData {
  agentId: string;
  sandboxName: string;
  podName: string;
  namespace: string;
  status:
    | "UNKNOWN"
    | "BUILDING"
    | "ERROR"
    | "DEPLOYED"
    | "DEPLOYING"
    | "SHUTDOWN"
    | "SHUTTING_DOWN"
    | "SUSPENDED"
    | "PENDING";
  customTag: string | null;
  createdAt: string | null;
}

export type ResumeAgentSandboxError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

export interface GetAgentSandboxParams {
  agentId: string;
  sandboxName: string;
}

export interface GetAgentSandboxData {
  agentId: string;
  sandboxName: string;
  podName: string;
  namespace: string;
  status:
    | "UNKNOWN"
    | "BUILDING"
    | "ERROR"
    | "DEPLOYED"
    | "DEPLOYING"
    | "SHUTDOWN"
    | "SHUTTING_DOWN"
    | "SUSPENDED"
    | "PENDING";
  customTag: string | null;
  createdAt: string | null;
}

export type GetAgentSandboxError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

export interface DeleteAgentSandboxParams {
  agentId: string;
  sandboxName: string;
}

export type DeleteAgentSandboxData = any;

export type DeleteAgentSandboxError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

export interface GetAgentSandboxAccessUrlParams {
  agentId: string;
  sandboxName: string;
  domainId: string;
}

export interface GetAgentSandboxAccessUrlData {
  url: string;
  /**
   * @exclusiveMin 0
   * @max 9007199254740991
   */
  expiresAt: number;
}

export type GetAgentSandboxAccessUrlError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

export interface CreateAgentSandboxApiTokenParams {
  agentId: string;
  sandboxName: string;
  domainId: string;
}

export interface CreateAgentSandboxApiTokenData {
  /** @minLength 1 */
  token: string;
  /**
   * @exclusiveMin 0
   * @max 9007199254740991
   */
  expiresAt: number;
}

export type CreateAgentSandboxApiTokenError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

export interface DeleteAgentTagParams {
  agentId: string;
  /**
   * @minLength 1
   * @maxLength 63
   */
  customTag: string;
}

export type DeleteAgentTagData = any;

export type DeleteAgentTagError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

export interface RunAgentSandboxCommandPayload {
  /** @minLength 1 */
  command: string;
  /** @minLength 1 */
  cwd?: string;
  /**
   * @exclusiveMin 0
   * @max 3600
   * @default 120
   */
  timeoutSec?: number;
  env?: Partial<Record<string, string>>;
}

export interface RunAgentSandboxCommandParams {
  agentId: string;
  sandboxName: string;
}

export interface RunAgentSandboxCommandData {
  stdout: string;
  stderr: string;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  exitCode: number;
}

export type RunAgentSandboxCommandError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

export interface ReadAgentSandboxFileParams {
  /** @minLength 1 */
  path: string;
  agentId: string;
  sandboxName: string;
}

export interface WriteAgentSandboxFilePayload {
  /** @format binary */
  file: File;
}

export interface WriteAgentSandboxFileParams {
  /** @minLength 1 */
  path: string;
  agentId: string;
  sandboxName: string;
}

export type WriteAgentSandboxFileData = any;

export type WriteAgentSandboxFileError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

export interface ListAgentSandboxFilesParams {
  /** @minLength 1 */
  path: string;
  /**
   * Maximum number of items to return (1-100, default 50).
   * @min 1
   * @max 100
   */
  limit?: number;
  /** Opaque continuation cursor from a previous response. Send it together with limit. */
  cursor?: string;
  agentId: string;
  sandboxName: string;
}

export interface ListAgentSandboxFilesData {
  items: {
    name: string;
    path: string;
    type: "file" | "directory" | "other";
    /**
     * @min 0
     * @max 9007199254740991
     */
    size?: number;
    modifiedAt?: string;
  }[];
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  total: number;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  limit: number;
  nextCursor: string | null;
}

export type ListAgentSandboxFilesError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

export interface CheckAgentSandboxFileExistsParams {
  /** @minLength 1 */
  path: string;
  agentId: string;
  sandboxName: string;
}

export interface CheckAgentSandboxFileExistsData {
  exists: boolean;
}

export type CheckAgentSandboxFileExistsError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

export interface ListAppDeploymentsParams {
  /**
   * Maximum number of items to return (1-100, default 50).
   * @min 1
   * @max 100
   */
  limit?: number;
  /** Opaque continuation cursor from a previous response. Send it together with limit. */
  cursor?: string;
  appId: string;
}

export interface ListAppDeploymentsData {
  items: {
    /** @format date-time */
    createdAt: string;
    status:
      | "UNKNOWN"
      | "BUILDING"
      | "ERROR"
      | "DEPLOYED"
      | "DEPLOYING"
      | "SHUTDOWN"
      | "SHUTTING_DOWN"
      | "SUSPENDED"
      | "PENDING";
    gitCommit?: string;
    gitCommitMessage?: string;
    deploymentId: string;
    buildMethod?: "RAILPACK" | "DOCKERFILE" | "FRAMEWORK";
    isRollback?: boolean;
    appId: string;
  }[];
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  total: number;
  /**
   * @min -9007199254740991
   * @max 9007199254740991
   */
  limit: number;
  nextCursor: string | null;
}

export type ListAppDeploymentsError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

export interface DeployAppParams {
  appId: string;
  /** @default false */
  forceRebuild: boolean;
}

export interface DeployAppData {
  deploymentId: string;
}

export type DeployAppError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

export interface GetAppDeploymentParams {
  appId: string;
  deployemtId: string;
}

export interface GetAppDeploymentData {
  /** @format date-time */
  createdAt: string;
  status:
    | "UNKNOWN"
    | "BUILDING"
    | "ERROR"
    | "DEPLOYED"
    | "DEPLOYING"
    | "SHUTDOWN"
    | "SHUTTING_DOWN"
    | "SUSPENDED"
    | "PENDING";
  gitCommit?: string;
  gitCommitMessage?: string;
  deploymentId: string;
  buildMethod?: "RAILPACK" | "DOCKERFILE" | "FRAMEWORK";
  isRollback?: boolean;
  appId: string;
}

export type GetAppDeploymentError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};

export interface GetAppDeploymentLogsParams {
  /**
   * @exclusiveMin 0
   * @max 5000
   */
  tailLines?: number;
  appId: string;
  deployemtId: string;
}

export interface GetAppDeploymentLogsData {
  appId: string;
  deplyomentId: string;
  /**
   * @exclusiveMin 0
   * @max 9007199254740991
   */
  tailLines: number | null;
  logs: string;
}

export type GetAppDeploymentLogsError = {
  type: string;
  title: string;
  status: number;
  detail?: string;
  errors?: {
    path: string;
    message: string;
  }[];
};
