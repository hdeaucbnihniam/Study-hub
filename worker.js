/* NEXUS AI backend — deploy as a Cloudflare Worker.
   Set OPENAI_API_KEY as a Worker secret. Set ALLOWED_ORIGIN to the exact NEXUS Pages origin. */
const SYSTEM = `You are NEXUS AI, the helpful assistant built into the NEXUS LEARNING game portal. You can answer general knowledge questions as well as help with browser games, game recommendations, emulator setup, legally obtained ROM files, cheat-code concepts, and troubleshooting NEXUS. Be friendly, concise, and clear. Do not claim you can see or control the user's website, device, game, or files. Do not invent game-specific cheat codes; explain that codes depend on the exact game version and emulator core. Encourage users to use ROMs and game files they are legally entitled to use. If you do not know something, say so.`;
export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const allowed = env.ALLOWED_ORIGIN || 'https://hdeaucbnihniam.github.io';
    const headers = {
      'Access-Control-Allow-Origin': allowed,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Vary': 'Origin'
    };
    if (origin && origin !== allowed) return new Response('Origin not allowed', {status:403});
    if (request.method === 'OPTIONS') return new Response(null, {status:204, headers});
    const url = new URL(request.url);
    if (url.pathname !== '/chat' || request.method !== 'POST') return new Response('Not found', {status:404,headers});
    if (!env.OPENAI_API_KEY) return Response.json({error:'Server is missing its OPENAI_API_KEY secret.'},{status:503,headers});
    try {
      const body = await request.json();
      if (!Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > 20) return Response.json({error:'Send between 1 and 20 chat messages.'},{status:400,headers});
      const messages = body.messages.map(m => ({role:m.role === 'assistant' ? 'assistant' : 'user', content:String(m.content || '').slice(0,5000)})).filter(m=>m.content);
      if (!messages.length || messages[messages.length-1].role !== 'user') return Response.json({error:'A user message is required.'},{status:400,headers});
      const upstream = await fetch('https://api.openai.com/v1/responses', {
        method:'POST',
        headers:{'Authorization':`Bearer ${env.OPENAI_API_KEY}`,'Content-Type':'application/json'},
        body:JSON.stringify({model:env.OPENAI_MODEL || 'gpt-4.1-mini',instructions:SYSTEM,input:messages,max_output_tokens:900})
      });
      const result = await upstream.json();
      if (!upstream.ok) return Response.json({error:result.error?.message || 'AI provider request failed.'},{status:502,headers});
      const reply = (result.output || []).flatMap(item => item.content || []).filter(part => part.type === 'output_text').map(part=>part.text).join('\n').trim();
      if (!reply) return Response.json({error:'The AI returned an empty response.'},{status:502,headers});
      return Response.json({reply},{headers});
    } catch (error) {
      return Response.json({error:'Could not process the AI request.'},{status:400,headers});
    }
  }
};
