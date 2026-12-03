declare namespace Cloudflare {
  interface Env {
    DB?: D1Database;
    PUSH_ADMIN_EMAIL?: string;
    VAPID_PUBLIC_KEY?: string;
    VAPID_PRIVATE_KEY?: string;
    VAPID_SUBJECT?: string;
    REMINDER_DISPATCH_SECRET?: string;
    BUCKET?: R2Bucket;
  }
}
