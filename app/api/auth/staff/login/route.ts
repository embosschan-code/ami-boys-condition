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

  const { data: staff, error } = await supabase
    .from('staff')
    .select('id, name, role, team_id, is_admin')
    .eq('login_id', login_id)
    .eq('password_hash', hashPassword(password))
    .single()

  if (error || !staff) {
    return NextResponse.json({ error: 'ログインIDまたはパスワードが違います' }, { status: 401 })
  }

  const response = NextResponse.json({ staff })
  response.cookies.set('staff_id', staff.id, { httpOnly: true, path: '/' })
  response.cookies.set('staff_name', staff.name, { path: '/' })
  response.cookies.set('is_admin', String(staff.is_admin), { path: '/' })
  return response
}
