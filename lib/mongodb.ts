import mongoose from "mongoose"

const MONGODB_URI = process.env.MONGODB_URI

if (!MONGODB_URI) {
  throw new Error("Please define the MONGODB_URI environment variable")
}

type MongooseInstance = typeof mongoose

interface MongooseCache {
  conn: MongooseInstance | null
  promise: Promise<MongooseInstance> | null
}

declare global {
  // eslint-disable-next-line no-var
  var mongooseCache: MongooseCache | undefined
}

const globalWithMongoose = globalThis as typeof globalThis & {
  mongooseCache?: MongooseCache
}

// Reuse the same cache object across hot reloads in development.
const cached: MongooseCache = globalWithMongoose.mongooseCache ?? {
  conn: null,
  promise: null,
}

if (!globalWithMongoose.mongooseCache) {
  globalWithMongoose.mongooseCache = cached
}

export async function connectToDatabase(): Promise<MongooseInstance> {
  // Return early when a connection is already established.
  if (cached.conn) {
    return cached.conn
  }

  // Create a single in-flight connection promise to prevent duplicate connects.
  if (!cached.promise) {
    const options: mongoose.ConnectOptions = {
      bufferCommands: false,
    }

    cached.promise = mongoose.connect(MONGODB_URI, options)
  }

  try {
    cached.conn = await cached.promise
  } catch (error) {
    // Reset promise so future retries can attempt a fresh connection.
    cached.promise = null
    throw error
  }

  return cached.conn
}

