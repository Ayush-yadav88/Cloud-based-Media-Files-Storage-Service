import { Client, Account, Storage, Databases } from "appwrite";

const client = new Client()
  .setEndpoint(import.meta.env.VITE_APPWRITE_ENDPOINT)
  .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID);

export const account = new Account(client);
export const storage = new Storage(client);
export const databases = new Databases(client);

// Database and Collection IDs
export const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
export const STARRED_COLLECTION_ID = import.meta.env.VITE_APPWRITE_STARRED_COLLECTION_ID;
export const SHARED_COLLECTION_ID = import.meta.env.VITE_APPWRITE_SHARED_COLLECTION_ID;