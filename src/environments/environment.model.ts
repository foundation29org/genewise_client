// Shape of every environment*.ts file. The real files are gitignored:
// keep this interface and the *.sample files in sync when adding a key.

export interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
  measurementId?: string;
}

export interface Environment {
  production: boolean;
  /** Server URL: 'http://<direction>:<port>' */
  api: string;
  /** Value sent as x-api-key header */
  Server_Key: string;
  /** Application Insights instrumentation key */
  INSTRUMENTATION_KEY: string;
  firebase: FirebaseConfig;
}
