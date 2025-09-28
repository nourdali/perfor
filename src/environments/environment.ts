// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export interface Environment {
  production: boolean;
  apiUrl: string;
  defaultAvatars: {
    [key: string]: string;
  };
}

export const environment: Environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api',
  defaultAvatars: {
    'user1': 'https://ui-avatars.com/api/?name=John+Doe&background=random',
    'user2': 'https://ui-avatars.com/api/?name=Jane+Smith&background=random',
    'user3': 'https://ui-avatars.com/api/?name=Mike+Johnson&background=random',
    'user4': 'https://ui-avatars.com/api/?name=Sarah+Williams&background=random'
  }
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
