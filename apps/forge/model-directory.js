/* Curated from the NOVARIS-AI connector's free-LLM catalogue snapshot (2026-12-14).
   Counts are catalogue listings, not keys owned by NOVARIS. Plan bands are NOVARIS policy proposals,
   not provider entitlements or benchmark scores. Verify model IDs and quotas with providers before use. */
window.FORGE_MODEL_DIRECTORY = {
  source: "NOVARIS-AI/novaris-ai-connector README.md",
  snapshot: "2026-12-14",
  reportedModels: 298,
  reportedProviders: 23,
  providers: [
    {id:"nvidia-nim",name:"NVIDIA NIM",count:84,access:"permanent-free",key:"https://build.nvidia.com/settings/api-keys",models:[["moonshotai/kimi-k3.1-pro","Frontier","pro"],["poolside/laguna-xs-2.1","Advanced","plus"],["z-ai/glm-5.3-flash","Efficient","free"]]},
    {id:"modelscope",name:"ModelScope",count:33,access:"permanent-free",key:"https://modelscope.cn/my/myaccesstoken",models:[["deepseek-ai/DeepSeek-V4.1-Flash","Advanced","plus"],["nex-agi/Nex-N2.5-Pro","Advanced","plus"],["nex-agi/Nex-N2.5-mini","Efficient","free"]]},
    {id:"cloudflare-workers-ai",name:"Cloudflare Workers AI",count:24,access:"permanent-free",key:"https://dash.cloudflare.com/profile/api-tokens",models:[["@cf/zai-org/glm-5.3","Advanced","plus"],["@cf/deepseek-ai/deepseek-v4.1-flash-1017","Advanced","plus"],["@cf/thinkingmachines/inkling-2-small","Efficient","free"]]},
    {id:"opencode-zen",name:"OpenCode Zen",count:20,access:"permanent-free",key:"https://opencode.ai/auth",models:[["flint-v1.1-free","Advanced","plus"],["muse-ember-1.1-free","Advanced","plus"],["mimo-v2.6-flash-free","Efficient","free"]]},
    {id:"kilo-code",name:"Kilo Code",count:18,access:"permanent-free",key:"https://app.kilo.ai/profile",models:[["dots-studio/dots-3-note-preview:free","Advanced","plus"],["recursive/flint-v1.0:free","Advanced","plus"],["xingchen-agi/xing4.0-29b-a4b:free","Efficient","free"]]},
    {id:"google-gemini",name:"Google Gemini",count:14,access:"permanent-free",key:"https://aistudio.google.com/app/apikey",models:[["gemini-4-hydrogen","Frontier","pro"],["gemini-3.8-flash","Advanced","plus"],["gemini-3.7-flash","Efficient","free"]]},
    {id:"llm7",name:"LLM7.io",count:11,access:"permanent-free",key:"https://token.llm7.io",models:[["deepseek-v4-pro","Frontier","pro"],["glm-5.3-flash","Advanced","plus"],["DeepSeek-V4-Flash-0731","Efficient","free"]]},
    {id:"mistral",name:"Mistral AI",count:10,access:"permanent-free",key:"https://console.mistral.ai/api-keys",models:[["mistral-medium-3-5-128b","Frontier","pro"],["codestral","Advanced","plus"],["mistral-small-4","Efficient","free"]]},
    {id:"cohere",name:"Cohere",count:10,access:"permanent-free",key:"https://dashboard.cohere.com/api-keys",models:[["command-r","Advanced","plus"],["command-r7b","Efficient","free"],["command-r7b-arabic","Efficient","free"]]},
    {id:"groq",name:"Groq",count:9,access:"permanent-free",key:"https://console.groq.com/keys",models:[["openai/gpt-oss-120b","Frontier","pro"],["openai/gpt-oss-20b","Advanced","plus"],["openai/gpt-oss-safeguard-20b","Efficient","free"]]},
    {id:"ovhcloud",name:"OVHcloud AI Endpoints",count:8,access:"permanent-free",key:"https://www.ovhcloud.com/en/public-cloud/ai-endpoints/catalog/",models:[["qwen3.8-27b","Advanced","plus"],["qwen3.6-27b","Advanced","plus"],["qwen3.5-9b","Efficient","free"]]},
    {id:"agnes-ai",name:"Agnes AI",count:6,access:"permanent-free",key:"https://platform.agnes-ai.com/settings/apiKeys",models:[["agnes-3.0-flash","Advanced","plus"],["agnes-2.5-flash","Efficient","free"],["agnes-video-2.5-flash","Efficient","free"]]},
    {id:"aion-labs",name:"Aion Labs",count:4,access:"permanent-free",key:"https://www.aionlabs.ai/app/api-keys/",models:[["aion-labs/aion-3.0","Advanced","plus"],["aion-labs/aion-3.0-mini","Efficient","free"],["aion-labs/aion-2.0","Efficient","free"]]},
    {id:"gonka-broker",name:"Gonka Broker",count:4,access:"permanent-free",key:"https://app.gonkabroker.com/signup",models:[["MiniMaxAI/MiniMax-M2.7","Frontier","pro"],["deepseek-ai/DeepSeek-V4-Flash-0731","Advanced","plus"],["zai-org/GLM-5.3-Flash","Efficient","free"]]},
    {id:"z-ai",name:"Z AI (Zhipu AI)",count:4,access:"permanent-free",key:"https://open.bigmodel.cn/usercenter/apikeys",models:[["glm-4.7","Advanced","plus"],["glm-4.5-air","Advanced","plus"],["glm-4.6","Efficient","free"]]},
    {id:"perch-ai",name:"Perch AI",count:3,access:"permanent-free",key:"https://perch.ai/",models:[["perch-ai/crouton-alpha","Advanced","plus"],["perch-ai/deepseek-v4.1-flash-1017","Advanced","plus"],["perch-ai/glm-5.3-flash","Efficient","free"]]},
    {id:"chutes",name:"Chutes.ai",count:2,access:"permanent-free",key:"https://chutes.ai/",models:[["deepseek-ai/DeepSeek-R1","Advanced","plus"],["meta-llama/Meta-Llama-3.1-70B-Instruct","Efficient","free"]]},
    {id:"glhf",name:"Glhf.chat",count:2,access:"permanent-free",key:"https://glhf.chat/",models:[["meta-llama/Meta-Llama-3.1-70B-Instruct","Advanced","plus"],["mistralai/Mixtral-8x7B-Instruct-v0.1","Efficient","free"]]},
    {id:"grok-xai",name:"Grok (xAI)",count:2,access:"permanent-free",key:"https://console.x.ai/",models:[["grok-2","Advanced","plus"],["grok-2-mini","Efficient","free"]]},
    {id:"siliconflow",name:"SiliconFlow",count:2,access:"permanent-free",key:"https://cloud.siliconflow.cn/account/ak",models:[["XingChenAGI/Xing4.0-29B","Advanced","plus"],["tencent/Hunyuan-MT-7B","Efficient","free"]]},
    {id:"ollama-cloud",name:"Ollama Cloud",count:2,access:"permanent-free",key:"https://ollama.com/settings/keys",models:[["deepseek-v4-pro:0813","Frontier","pro"],["minimax-m3","Advanced","plus"]]},
    {id:"cline",name:"Cline",count:2,access:"permanent-free",key:"https://app.cline.bot/",models:[["nvidia/nemotron-3.5-lightning-free","Advanced","plus"],["cline-free/nemotron-3.5-super-vl","Efficient","free"]]},
    {id:"openrouter",name:"OpenRouter",count:24,access:"renewable-free",key:"https://openrouter.ai/workspaces/default/keys",models:[["nvidia/nemotron-3-ultra-550b-a55b:free","Frontier","pro"],["meta/muse-ember-1.1:free","Advanced","plus"],["stealth/crouton-alpha","Efficient","free"]]}
  ]
};
