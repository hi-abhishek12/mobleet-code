import { createClient, type SupabaseClient } from '@supabase/supabase-js';

let admin: SupabaseClient | null = null
let auth: SupabaseClient | null = null

const clientOpts = {
    auth: { autoRefreshToken: false, persistSession: false },
  }

export function getAuthClient(){
    if(auth === null || auth === undefined){
        auth = createClient(
            process.env.EXPO_PUBLIC_SUPABASE_URL!,
            process.env.EXPO_PUBLIC_SUPABASE_KEY!,
            clientOpts
        )
    }

    return auth;
}

export function getSupabaseAdmin() {
    if (admin === null || admin === undefined) {
      admin = createClient(
        process.env.EXPO_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!,
        clientOpts,
      );
    }
  
    return admin;
  }

export async function getUserFromUrl(request:Request) {
    const token = request.headers.get('Authorization')?.replace('bearer' , "").trim();

    if(!token) return null;

    const { data } = await getAuthClient().auth.getUser(token);

    return data.user ?? null;
}
