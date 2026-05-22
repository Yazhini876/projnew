import { S3Client } from "@aws-sdk/client-s3";

const accountId = process.env.R2_ACCOUNT_ID;
const accessKeyId = process.env.R2_ACCESS_KEY_ID;
const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
const endpoint = process.env.R2_ENDPOINT || (accountId ? `https://${accountId}.r2.cloudflarestorage.com` : undefined);

export const r2Client = (() => {
  if (!accessKeyId || !secretAccessKey || !endpoint) {
    return new Proxy({} as any, {
      get(_, prop) {
        throw new Error(
          `R2 client was accessed but is not fully initialized. R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, and R2_ACCOUNT_ID (or R2_ENDPOINT) must be defined in your environment variables. Attempted to access property: ${String(prop)}`
        );
      }
    });
  }
  return new S3Client({
    region: "auto",
    endpoint,
    credentials: {
      accessKeyId,
      secretAccessKey,
    },
  });
})();
