import { S3Client, paginateListObjectsV2 } from "@aws-sdk/client-s3";
import { fromCognitoIdentityPool } from "@aws-sdk/credential-provider-cognito-identity";
import ENV from "./env";

const s3 = new S3Client({
  region: ENV.REGION,
  credentials: fromCognitoIdentityPool({
    clientConfig: { region: ENV.REGION },
    identityPoolId: ENV.COGNITO_IDENTITY,
  }),
});

// Returns a list of URLs from our bucket, newest -> oldest
export const getUrlsFromBucket = async (): Promise<string[]> => {
  const Prefix = ENV.BUCKET_PREFIX;
  const keys: string[] = [];

  try {
    const pages = paginateListObjectsV2(
      { client: s3 },
      { Bucket: ENV.BUCKET, Prefix }
    );
    for await (const page of pages) {
      page.Contents?.forEach((x) => x.Key && keys.push(x.Key));
    }
  } catch (err) {
    // Keep whatever pages we already fetched
    console.error("There was an error viewing your bucket:", err);
  }

  return keys
    .filter((key) => key !== Prefix)
    .map((key) => `${ENV.BUCKET_HREF}${key}`)
    .sort()
    .reverse();
};
