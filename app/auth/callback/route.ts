import { type NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase-server'

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url)
  const code = requestUrl.searchParams.get('code')

  const host = request.headers.get('host');
  const protocol = request.headers.get('x-forwarded-proto') || 'https';
  const siteUrl = `${protocol}://${host}`;

  if (code) {
    const supabase = createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    
    if (error) {
      console.error('Auth Exchange Error:', error);
      // If link is expired, maybe user is already logged in? 
      // Redirect to home anyway, the dashboard will handle session check.
      return NextResponse.redirect(`${siteUrl}/login?error=expired`);
    }
  }

  return NextResponse.redirect(siteUrl)
}
