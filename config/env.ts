// config/env.ts

declare const process: { env: { TEST_ENV?: string } };
const ENV = (typeof process !== "undefined" ? process.env.TEST_ENV : undefined) || "dev";

const config = {
  dev: {
    baseUrl: "https://coudpouss.prometteur.in",
  },

  // prod: {
  //   baseUrl: "https://coudpouss.prometteur.in",
  // },
};

export const baseURL = config[ENV as keyof typeof config].baseUrl;