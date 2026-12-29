declare namespace Cloudflare {
  interface Env {
    DB?: D1Database;
    BUCKET?: R2Bucket;
    JB_STORAGE_KEY?:string;
    JB_PASSES?:string;
    JB_OWNER?:string;
    JB_PREMIUM_0?:string; JB_PREMIUM_1?:string;
    JB_PREMIUM_2?:string; JB_PREMIUM_3?:string;
    JB_PREMIUM_4?:string; JB_PREMIUM_5?:string;
    JB_PREMIUM_6?:string; JB_PREMIUM_7?:string;
    JB_LOCAL_ADMIN?:string; JB_SITES_IDENTITY?:string;
  }
}
