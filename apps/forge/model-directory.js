/* Provider/model discovery snapshot: 2026-12-14.
   298 unique free/trial models across 31 providers; 521 provider-model listings.
   239 models are reported as live-API verified by the source catalogue.
   "online" is provider-level online count; "modelsListed" is provider's total listed free offerings.
   Displayed model IDs are a featured subset. Capability bands are NOVARIS editorial plan tiers,
   not independent benchmark scores. Provider access, quotas and model IDs can change. */
window.FORGE_MODEL_DIRECTORY = {
  "source": "NOVARIS-AI/novaris-ai-connector README.md",
  "snapshot": "2026-12-14",
  "reportedModels": 298,
  "reportedProviders": 31,
  "providers": [
    {
      "id": "nvidia-nim",
      "name": "NVIDIA NIM",
      "access": "permanent-free",
      "key": "https://build.nvidia.com/settings/api-keys",
      "models": [
        [
          "moonshotai/kimi-k3.1-pro",
          "Frontier",
          "pro"
        ],
        [
          "poolside/laguna-xs-2.1",
          "Advanced",
          "plus"
        ],
        [
          "z-ai/glm-5.3-flash",
          "Efficient",
          "free"
        ]
      ],
      "online": 84,
      "modelsListed": 142
    },
    {
      "id": "modelscope",
      "name": "ModelScope",
      "access": "permanent-free",
      "key": "https://modelscope.cn/my/myaccesstoken",
      "models": [
        [
          "deepseek-ai/DeepSeek-V4.1-Flash",
          "Advanced",
          "plus"
        ],
        [
          "nex-agi/Nex-N2.5-Pro",
          "Advanced",
          "plus"
        ],
        [
          "nex-agi/Nex-N2.5-mini",
          "Efficient",
          "free"
        ]
      ],
      "online": 33,
      "modelsListed": 61
    },
    {
      "id": "cloudflare-workers-ai",
      "name": "Cloudflare Workers AI",
      "access": "permanent-free",
      "key": "https://dash.cloudflare.com/profile/api-tokens",
      "models": [
        [
          "@cf/zai-org/glm-5.3",
          "Advanced",
          "plus"
        ],
        [
          "@cf/deepseek-ai/deepseek-v4.1-flash-1017",
          "Advanced",
          "plus"
        ],
        [
          "@cf/thinkingmachines/inkling-2-small",
          "Efficient",
          "free"
        ]
      ],
      "online": 24,
      "modelsListed": 30
    },
    {
      "id": "opencode-zen",
      "name": "OpenCode Zen",
      "access": "permanent-free",
      "key": "https://opencode.ai/auth",
      "models": [
        [
          "flint-v1.1-free",
          "Advanced",
          "plus"
        ],
        [
          "muse-ember-1.1-free",
          "Advanced",
          "plus"
        ],
        [
          "mimo-v2.6-flash-free",
          "Efficient",
          "free"
        ]
      ],
      "online": 20,
      "modelsListed": 32
    },
    {
      "id": "kilo-code",
      "name": "Kilo Code",
      "access": "permanent-free",
      "key": "https://app.kilo.ai/profile",
      "models": [
        [
          "dots-studio/dots-3-note-preview:free",
          "Advanced",
          "plus"
        ],
        [
          "recursive/flint-v1.0:free",
          "Advanced",
          "plus"
        ],
        [
          "xingchen-agi/xing4.0-29b-a4b:free",
          "Efficient",
          "free"
        ]
      ],
      "online": 18,
      "modelsListed": 31
    },
    {
      "id": "google-gemini",
      "name": "Google Gemini",
      "access": "permanent-free",
      "key": "https://aistudio.google.com/app/apikey",
      "models": [
        [
          "gemini-4-hydrogen",
          "Frontier",
          "pro"
        ],
        [
          "gemini-3.8-flash",
          "Advanced",
          "plus"
        ],
        [
          "gemini-3.7-flash",
          "Efficient",
          "free"
        ]
      ],
      "online": 14,
      "modelsListed": 22
    },
    {
      "id": "llm7",
      "name": "LLM7.io",
      "access": "permanent-free",
      "key": "https://token.llm7.io",
      "models": [
        [
          "deepseek-v4-pro",
          "Frontier",
          "pro"
        ],
        [
          "glm-5.3-flash",
          "Advanced",
          "plus"
        ],
        [
          "DeepSeek-V4-Flash-0731",
          "Efficient",
          "free"
        ]
      ],
      "online": 11,
      "modelsListed": 24
    },
    {
      "id": "mistral",
      "name": "Mistral AI",
      "access": "permanent-free",
      "key": "https://console.mistral.ai/api-keys",
      "models": [
        [
          "mistral-medium-3-5-128b",
          "Frontier",
          "pro"
        ],
        [
          "codestral",
          "Advanced",
          "plus"
        ],
        [
          "mistral-small-4",
          "Efficient",
          "free"
        ]
      ],
      "online": 10,
      "modelsListed": 15
    },
    {
      "id": "cohere",
      "name": "Cohere",
      "access": "permanent-free",
      "key": "https://dashboard.cohere.com/api-keys",
      "models": [
        [
          "command-r",
          "Advanced",
          "plus"
        ],
        [
          "command-r7b",
          "Efficient",
          "free"
        ],
        [
          "command-r7b-arabic",
          "Efficient",
          "free"
        ]
      ],
      "online": 10,
      "modelsListed": 12
    },
    {
      "id": "groq",
      "name": "Groq",
      "access": "permanent-free",
      "key": "https://console.groq.com/keys",
      "models": [
        [
          "openai/gpt-oss-120b",
          "Frontier",
          "pro"
        ],
        [
          "openai/gpt-oss-20b",
          "Advanced",
          "plus"
        ],
        [
          "openai/gpt-oss-safeguard-20b",
          "Efficient",
          "free"
        ]
      ],
      "online": 9,
      "modelsListed": 18
    },
    {
      "id": "ovhcloud",
      "name": "OVHcloud AI Endpoints",
      "access": "permanent-free",
      "key": "https://www.ovhcloud.com/en/public-cloud/ai-endpoints/catalog/",
      "models": [
        [
          "qwen3.8-27b",
          "Advanced",
          "plus"
        ],
        [
          "qwen3.6-27b",
          "Advanced",
          "plus"
        ],
        [
          "qwen3.5-9b",
          "Efficient",
          "free"
        ]
      ],
      "online": 8,
      "modelsListed": 16
    },
    {
      "id": "agnes-ai",
      "name": "Agnes AI",
      "access": "permanent-free",
      "key": "https://platform.agnes-ai.com/settings/apiKeys",
      "models": [
        [
          "agnes-3.0-flash",
          "Advanced",
          "plus"
        ],
        [
          "agnes-2.5-flash",
          "Efficient",
          "free"
        ],
        [
          "agnes-video-2.5-flash",
          "Efficient",
          "free"
        ]
      ],
      "online": 6,
      "modelsListed": 6
    },
    {
      "id": "aion-labs",
      "name": "Aion Labs",
      "access": "permanent-free",
      "key": "https://www.aionlabs.ai/app/api-keys/",
      "models": [
        [
          "aion-labs/aion-3.0",
          "Advanced",
          "plus"
        ],
        [
          "aion-labs/aion-3.0-mini",
          "Efficient",
          "free"
        ],
        [
          "aion-labs/aion-2.0",
          "Efficient",
          "free"
        ]
      ],
      "online": 4,
      "modelsListed": 11
    },
    {
      "id": "gonka-broker",
      "name": "Gonka Broker",
      "access": "permanent-free",
      "key": "https://app.gonkabroker.com/signup",
      "models": [
        [
          "MiniMaxAI/MiniMax-M2.7",
          "Frontier",
          "pro"
        ],
        [
          "deepseek-ai/DeepSeek-V4-Flash-0731",
          "Advanced",
          "plus"
        ],
        [
          "zai-org/GLM-5.3-Flash",
          "Efficient",
          "free"
        ]
      ],
      "online": 4,
      "modelsListed": 4
    },
    {
      "id": "z-ai",
      "name": "Z AI (Zhipu AI)",
      "access": "permanent-free",
      "key": "https://open.bigmodel.cn/usercenter/apikeys",
      "models": [
        [
          "glm-4.7",
          "Advanced",
          "plus"
        ],
        [
          "glm-4.5-air",
          "Advanced",
          "plus"
        ],
        [
          "glm-4.6",
          "Efficient",
          "free"
        ]
      ],
      "online": 4,
      "modelsListed": 8
    },
    {
      "id": "perch-ai",
      "name": "Perch AI",
      "access": "permanent-free",
      "key": "https://perch.ai/",
      "models": [
        [
          "perch-ai/crouton-alpha",
          "Advanced",
          "plus"
        ],
        [
          "perch-ai/deepseek-v4.1-flash-1017",
          "Advanced",
          "plus"
        ],
        [
          "perch-ai/glm-5.3-flash",
          "Efficient",
          "free"
        ]
      ],
      "online": 3,
      "modelsListed": 3
    },
    {
      "id": "chutes",
      "name": "Chutes.ai",
      "access": "permanent-free",
      "key": "https://chutes.ai/",
      "models": [
        [
          "deepseek-ai/DeepSeek-R1",
          "Advanced",
          "plus"
        ],
        [
          "meta-llama/Meta-Llama-3.1-70B-Instruct",
          "Efficient",
          "free"
        ]
      ],
      "online": 2,
      "modelsListed": 2
    },
    {
      "id": "glhf",
      "name": "Glhf.chat",
      "access": "permanent-free",
      "key": "https://glhf.chat/",
      "models": [
        [
          "meta-llama/Meta-Llama-3.1-70B-Instruct",
          "Advanced",
          "plus"
        ],
        [
          "mistralai/Mixtral-8x7B-Instruct-v0.1",
          "Efficient",
          "free"
        ]
      ],
      "online": 2,
      "modelsListed": 2
    },
    {
      "id": "grok-xai",
      "name": "Grok (xAI)",
      "access": "permanent-free",
      "key": "https://console.x.ai/",
      "models": [
        [
          "grok-2",
          "Advanced",
          "plus"
        ],
        [
          "grok-2-mini",
          "Efficient",
          "free"
        ]
      ],
      "online": 2,
      "modelsListed": 2
    },
    {
      "id": "siliconflow",
      "name": "SiliconFlow",
      "access": "permanent-free",
      "key": "https://cloud.siliconflow.cn/account/ak",
      "models": [
        [
          "XingChenAGI/Xing4.0-29B",
          "Advanced",
          "plus"
        ],
        [
          "tencent/Hunyuan-MT-7B",
          "Efficient",
          "free"
        ]
      ],
      "online": 2,
      "modelsListed": 5
    },
    {
      "id": "ollama-cloud",
      "name": "Ollama Cloud",
      "access": "permanent-free",
      "key": "https://ollama.com/settings/keys",
      "models": [
        [
          "deepseek-v4-pro:0813",
          "Frontier",
          "pro"
        ],
        [
          "minimax-m3",
          "Advanced",
          "plus"
        ]
      ],
      "online": 2,
      "modelsListed": 11
    },
    {
      "id": "cline",
      "name": "Cline",
      "access": "permanent-free",
      "key": "https://app.cline.bot/",
      "models": [
        [
          "nvidia/nemotron-3.5-lightning-free",
          "Advanced",
          "plus"
        ],
        [
          "cline-free/nemotron-3.5-super-vl",
          "Efficient",
          "free"
        ]
      ],
      "online": 2,
      "modelsListed": 2
    },
    {
      "id": "openrouter",
      "name": "OpenRouter",
      "access": "renewable-free",
      "key": "https://openrouter.ai/workspaces/default/keys",
      "models": [
        [
          "nvidia/nemotron-3-ultra-550b-a55b:free",
          "Frontier",
          "pro"
        ],
        [
          "meta/muse-ember-1.1:free",
          "Advanced",
          "plus"
        ],
        [
          "stealth/crouton-alpha",
          "Efficient",
          "free"
        ]
      ],
      "online": 24,
      "modelsListed": 43
    },
    {
      "id": "cerebras",
      "name": "Cerebras",
      "key": "https://cloud.cerebras.ai/",
      "access": "permanent-free",
      "models": [],
      "online": 0,
      "modelsListed": 0
    },
    {
      "id": "deepseek",
      "name": "DeepSeek",
      "key": "https://platform.deepseek.com/",
      "access": "permanent-free",
      "models": [],
      "online": 0,
      "modelsListed": 2
    },
    {
      "id": "sambanova",
      "name": "SambaNova",
      "key": "https://cloud.sambanova.ai/",
      "access": "permanent-free",
      "models": [],
      "online": 0,
      "modelsListed": 4
    },
    {
      "id": "nscale",
      "name": "Nscale",
      "key": "https://console.nscale.com/",
      "access": "permanent-free",
      "models": [],
      "online": 0,
      "modelsListed": 2
    },
    {
      "id": "alibaba-cloud",
      "name": "Alibaba Cloud Model Studio",
      "key": "https://bailian.console.alibabacloud.com/",
      "access": "permanent-free",
      "models": [],
      "online": 0,
      "modelsListed": 5
    },
    {
      "id": "nebius",
      "name": "Nebius",
      "key": "https://studio.nebius.com/",
      "access": "permanent-free",
      "models": [],
      "online": 0,
      "modelsListed": 1
    },
    {
      "id": "ai21",
      "name": "AI21 Labs",
      "key": "https://studio.ai21.com/",
      "access": "permanent-free",
      "models": [],
      "online": 0,
      "modelsListed": 2
    },
    {
      "id": "xai",
      "name": "xAI",
      "key": "https://console.x.ai/",
      "access": "permanent-free",
      "models": [],
      "online": 0,
      "modelsListed": 3
    }
  ],
  "reportedProviderListings": 521,
  "verifiedModels": 239
};
