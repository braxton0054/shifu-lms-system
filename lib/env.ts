import { createEnv } from '@t3-oss/env-core';
import { z } from 'zod';

export const env = createEnv({
    server: {
        DATABASE_URL: z.url(),
        BETTER_AUTH_SECRET: z.string().min(1),
        BETTER_AUTH_URL: z.string().url(),
        GITHUB_CLIENT_ID: z.string().min(1),
        GITHUB_CLIENT_SECRET: z.string().min(1),
        RESEND_API_KEY: z.string().min(1),
        RESEND_FROM_EMAIL: z.string().min(1),
    },
   
    /**
     * the prfix that clentside must have. this enforced both  at 
     * a type-level and at runtime. if you want to expose a variable to the client,
     */
    clientPrefix: 'PUBLIC_',
    client: {
    // PUBLIC_CLERK _PUBLISHABLE_KEY: z.string().min(1),
},

/**
 * what object hold the envroment variables at runtime. this is usually process.env, but you can override it for testing or other purposes.
 * process.env is the default, or  import,nate.env from 'env' if you are using the env package.
 */
    runtimeEnv: process.env,

     /**
      * by  default, this libray will feed the env variables to the client, directly to
      * the zod validetor
      * 
      * this means if you have an empty string in your env, it will be passed to the client as an empty string, and the zod validator will throw an error.
      * 
      */

emptyStringAsUndefined: true,
     
});