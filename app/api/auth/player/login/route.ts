import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import crypto from 'crypto'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

function hashPassword(password: string): string {
  return crypto.createHash('sha256').update(password).digest('hex')
}

export async function POST(request: NextRequest) {
  const { login_id, password } = await request.json()

  const { data: player, error } = await supabase
    .from('players')
    .select('id, name, grade, position, team_id')
    .eq('login_id', login_id)
    .eq('password_hash', hashPassword(password))
    .eq('is_active', true)
    .single()

  if (error || !player) {
    return NextResponse.json({ error: 'ログインIDまたはパスワードが違います' }, { status: 401 })
  }

  const response = NextResponse.json({ player })
  response.cookies.set('player_id', player.id, { httpOnly: true, path: '/' })
  response.cookies.set('player_name', player.name, { path: '/' })
  return response
}
