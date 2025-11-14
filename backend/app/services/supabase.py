from typing import Optional
from ..config import settings

try:
    from supabase import create_client
except Exception:
    create_client = None  # type: ignore


def get_supabase():
    if not create_client or not settings.SUPABASE_URL or not settings.SUPABASE_ANON_KEY:
        return None
    return create_client(settings.SUPABASE_URL, settings.SUPABASE_ANON_KEY)


def example_fetch_profile(user_id: str) -> Optional[dict]:
    client = get_supabase()
    if not client:
        return None
    resp = client.table('profiles').select('*').eq('id', user_id).single().execute()
    return resp.data
