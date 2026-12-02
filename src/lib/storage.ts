import "server-only";
import { DeleteObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

/**
 * Neon Object Storage (S3-compatible) for the admin media library.
 * Bucket `media` is declared in neon.ts with public read access.
 *
 * Env vars: MEDIA_S3_* take priority. Locally the AWS_* names written by
 * `neon env pull` are used as a fallback. On Vercel, set the MEDIA_S3_* names:
 * Vercel reserves the AWS_* names, and its own AWS_* values would otherwise
 * leak into the SDK's default credential chain.
 */
export const MEDIA_BUCKET = "media";

function config() {
  const env = process.env;
  const endpoint = (env.MEDIA_S3_ENDPOINT || env.AWS_ENDPOINT_URL_S3 || "").replace(/\/$/, "");
  const region = env.MEDIA_S3_REGION || env.AWS_REGION || "eu-central-1";
  const accessKeyId = env.MEDIA_S3_ACCESS_KEY_ID || env.AWS_ACCESS_KEY_ID || "";
  const secretAccessKey = env.MEDIA_S3_SECRET_ACCESS_KEY || env.AWS_SECRET_ACCESS_KEY || "";
  if (!endpoint || !accessKeyId || !secretAccessKey) return null;
  return { endpoint, region, accessKeyId, secretAccessKey };
}

export const isStorageConfigured = () => config() !== null;

let client: S3Client | null = null;
function s3() {
  const c = config();
  if (!c) throw new Error("Media storage is not configured (MEDIA_S3_ENDPOINT / keys missing)");
  client ??= new S3Client({
    endpoint: c.endpoint,
    region: c.region,
    credentials: { accessKeyId: c.accessKeyId, secretAccessKey: c.secretAccessKey },
    forcePathStyle: true, // required by Neon
  });
  return { client, endpoint: c.endpoint };
}

/** Public address of an object in the public-read media bucket. */
export function publicUrl(key: string) {
  const { endpoint } = s3();
  return `${endpoint}/${MEDIA_BUCKET}/${key.split("/").map(encodeURIComponent).join("/")}`;
}

export async function putMedia(key: string, body: Uint8Array, contentType: string) {
  const { client } = s3();
  await client.send(
    new PutObjectCommand({
      Bucket: MEDIA_BUCKET,
      Key: key,
      Body: body,
      ContentType: contentType,
      // Keys are unique per upload, so the file at a key never changes
      CacheControl: "public, max-age=31536000, immutable",
    })
  );
  return publicUrl(key);
}

export async function deleteMedia(key: string) {
  const { client } = s3();
  await client.send(new DeleteObjectCommand({ Bucket: MEDIA_BUCKET, Key: key }));
}
