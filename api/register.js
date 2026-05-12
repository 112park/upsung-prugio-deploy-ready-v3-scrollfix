const { createClient } = require('@supabase/supabase-js');

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'POST 요청만 가능합니다.' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const name = String(body.name || '').trim();
    const phone = String(body.phone || '').trim();
    const service = String(body.service || '').trim();
    const visitDate = String(body.visit_date || '').trim();
    const visitTime = String(body.visit_time || '').trim();
    const age = String(body.age || '').trim();
    const source = String(body.source || '업성 푸르지오 레이크시티 홈페이지').trim();

    if (!name || !phone || !visitDate || !visitTime) {
      return res.status(400).json({ success: false, message: '필수 항목이 누락되었습니다.' });
    }

    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;
    const tableName = process.env.SUPABASE_TABLE || 'customers';

    if (!supabaseUrl || !supabaseKey) {
      return res.status(500).json({
        success: false,
        message: 'Supabase 환경변수가 설정되지 않았습니다. Vercel 환경변수 SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY를 입력해 주세요.'
      });
    }

    const supabase = createClient(supabaseUrl, supabaseKey);
    const message = [`서비스: ${service || '-'}`, `희망일시: ${visitDate} ${visitTime}`, `연령대: ${age || '-'}`, `유입: ${source}`].join('\n');

    // 기존 상담 테이블에 흔히 있는 최소 컬럼만 사용합니다: name, phone, message, agree_marketing.
    const { error } = await supabase.from(tableName).insert({
      name,
      phone,
      message,
      agree_marketing: true
    });

    if (error) {
      console.error('[Supabase insert error]', error);
      return res.status(500).json({ success: false, message: error.message || 'DB 저장 중 오류가 발생했습니다.' });
    }

    return res.status(200).json({ success: true, message: '예약이 접수되었습니다.' });
  } catch (error) {
    console.error('[register api error]', error);
    return res.status(500).json({ success: false, message: '서버 오류가 발생했습니다.' });
  }
};
