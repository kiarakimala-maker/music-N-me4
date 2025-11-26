import S3 from 'aws-sdk/clients/s3';
import { v4 as uuidv4 } from 'uuid';
const s3 = new S3({
  endpoint: process.env.MINIO_ENDPOINT ? `http://${process.env.MINIO_ENDPOINT}:${process.env.MINIO_PORT}` : undefined,
  accessKeyId: process.env.MINIO_ACCESS_KEY,
  secretAccessKey: process.env.MINIO_SECRET_KEY,
  s3ForcePathStyle: process.env.S3_FORCE_PATH_STYLE === 'true'
});
export async function uploadToStorage(buffer: Buffer, filename: string, contentType: string) {
  const key = `audio/${uuidv4()}-${filename}`;
  await s3.upload({
    Bucket: process.env.MINIO_BUCKET,
    Key: key,
    Body: buffer,
    ContentType: contentType
  }).promise();
  const url = `${process.env.FRONTEND_IMAGE_CDN_URL || `http://${process.env.MINIO_ENDPOINT}:9000`}/${process.env.MINIO_BUCKET}/${key}`;
  return { key, url };
}
