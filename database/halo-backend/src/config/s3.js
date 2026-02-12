// S3 / Cloudflare R2 Configuration
import AWS from 'aws-sdk';
import { config } from './env.js';

let s3Client = null;

// Initialize S3 client
export const initS3 = () => {
  if (!config.s3.endpoint || !config.s3.accessKey) {
    console.warn('⚠️ S3 not configured - media uploads disabled');
    return null;
  }

  s3Client = new AWS.S3({
    endpoint: config.s3.endpoint,
    accessKeyId: config.s3.accessKey,
    secretAccessKey: config.s3.secretKey,
    s3ForcePathStyle: true,
    signatureVersion: 'v4',
    region: config.s3.region,
  });

  console.log('📁 S3/R2 client initialized');
  return s3Client;
};

// Get presigned URL for upload
export const getUploadUrl = async (key, contentType, expiresIn = 3600) => {
  if (!s3Client) {
    throw new Error('S3 not configured');
  }

  const params = {
    Bucket: config.s3.bucket,
    Key: key,
    ContentType: contentType,
    Expires: expiresIn,
  };

  return await s3Client.getSignedUrlPromise('putObject', params);
};

// Get presigned URL for download
export const getDownloadUrl = async (key, expiresIn = 3600) => {
  if (!s3Client) {
    throw new Error('S3 not configured');
  }

  const params = {
    Bucket: config.s3.bucket,
    Key: key,
    Expires: expiresIn,
  };

  return await s3Client.getSignedUrlPromise('getObject', params);
};

// Upload file directly
export const uploadFile = async (key, body, contentType) => {
  if (!s3Client) {
    throw new Error('S3 not configured');
  }

  const params = {
    Bucket: config.s3.bucket,
    Key: key,
    Body: body,
    ContentType: contentType,
  };

  return await s3Client.upload(params).promise();
};

// Delete file
export const deleteFile = async (key) => {
  if (!s3Client) {
    throw new Error('S3 not configured');
  }

  const params = {
    Bucket: config.s3.bucket,
    Key: key,
  };

  return await s3Client.deleteObject(params).promise();
};

// Generate unique file key
export const generateFileKey = (userId, type, filename) => {
  const timestamp = Date.now();
  const extension = filename.split('.').pop();
  return `${type}/${userId}/${timestamp}.${extension}`;
};

// Media types
export const MediaType = {
  AVATAR: 'avatars',
  CIRCLE_MEDIA: 'circle-media',
  MESSAGE_ATTACHMENT: 'message-attachments',
  REEL: 'reels',
  SCRAPBOOK: 'scrapbook',
};

// Health check
export const checkConnection = async () => {
  if (!s3Client) {
    return { connected: false, reason: 'not-configured' };
  }

  try {
    await s3Client.headBucket({ Bucket: config.s3.bucket }).promise();
    return { connected: true, bucket: config.s3.bucket };
  } catch (error) {
    return { connected: false, error: error.message };
  }
};

export const getClient = () => s3Client;

export default {
  initS3,
  getUploadUrl,
  getDownloadUrl,
  uploadFile,
  deleteFile,
  generateFileKey,
  MediaType,
  checkConnection,
  getClient,
};
