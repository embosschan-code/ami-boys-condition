import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export async function GET(request: NextRequest) {
  const today = new Date().toISOString().split('T')[0]

  // 今日提出済みの選手一覧を取得
  const { data: logs, error } = await supabase
    .from('condition_logs')
    .select(`
      id,
      player_id,
      activity_date,
      submitted_at,
      players (
        id,
        name,
        grade,
        position
      )
    `)
    .eq('activity_date', today)
    .order('submitted_at', { ascending: false })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  // 全選手リストも取得
  const { data: allPlayers, error: playersError } = await supabase
    .from('players')
    .select('id, name, grade, position')
    .eq('is_active', true)
    .order('grade', { ascending: true })

  if (playersError) {
    return NextResponse.json({ error: playersError.message }, { status: 500 })
  }

  const submittedPlayerIds = new Set(logs?.map(l => l.player_id) || [])
  const notSubmitted = allPlayers?.filter(p => !submittedPlayerIds.has(p.id)) || []

  return NextResponse.json({
    date: today,
    submitted: logs || [],
    notSubmitted,
    submittedCount: submittedPlayerIds.size,
    totalCount: allPlayers?.length || 0,
  })
}
