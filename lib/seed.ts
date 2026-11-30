// Fixtures sintéticas. Nenhum perfil ou histórico pessoal é distribuído.
import type {Rules,RadarState} from './types';
export const defaultRules:Rules={
  "name": "Demonstração",
  "minMatch": {
    "discover": 50,
    "recommend": 70,
    "send": 80
  },
  "weights": {
    "mandatory": 3,
    "desirable": 1
  },
  "desiredRoles": [
    "Operações",
    "Customer Operations",
    "Processos",
    "Planejamento",
    "Performance",
    "Backoffice"
  ],
  "excludedRoles": [],
  "areas": [
    "Operações",
    "Processos",
    "Planejamento",
    "Performance",
    "CX",
    "Fraude"
  ],
  "seniorities": [
    "Júnior",
    "Pleno"
  ],
  "sectors": [],
  "excludedSectors": [],
  "salaryFloor": 3000,
  "salaryTarget": 6000,
  "salaryAsk": 5000,
  "unknownSalary": "review",
  "contracts": [
    "CLT"
  ],
  "models": [
    "hybrid",
    "remote"
  ],
  "maxOnsiteDays": 3,
  "city": "São Paulo",
  "regions": [],
  "neighborhoods": [],
  "origin": {
    "label": "",
    "lat": null,
    "lng": null
  },
  "maxKm": 15,
  "maxMinutes": 60,
  "maxCommuteCost": 400,
  "recency": "24h",
  "customDays": 7,
  "favorites": [],
  "blocked": [],
  "targets": [],
  "platforms": [
    "LinkedIn",
    "Gupy",
    "InfoJobs",
    "Indeed",
    "Vagas.com",
    "Jobbol",
    "Pandapé"
  ],
  "days": [
    1,
    2,
    3,
    4,
    5
  ],
  "start": "14:00",
  "end": "16:00",
  "lastStart": "15:45",
  "dailyLimit": 10,
  "studyHours": 5,
  "criteria": {
    "role": {
      "mode": "preferred",
      "unknown": "review"
    },
    "area": {
      "mode": "preferred",
      "unknown": "review"
    },
    "seniority": {
      "mode": "preferred",
      "unknown": "review"
    },
    "sector": {
      "mode": "off",
      "unknown": "review"
    },
    "salary": {
      "mode": "required",
      "unknown": "review"
    },
    "contract": {
      "mode": "preferred",
      "unknown": "review"
    },
    "model": {
      "mode": "preferred",
      "unknown": "review"
    },
    "onsite": {
      "mode": "preferred",
      "unknown": "review"
    },
    "city": {
      "mode": "required",
      "unknown": "review"
    },
    "region": {
      "mode": "off",
      "unknown": "review"
    },
    "neighborhood": {
      "mode": "off",
      "unknown": "review"
    },
    "distance": {
      "mode": "off",
      "unknown": "review"
    },
    "commute": {
      "mode": "off",
      "unknown": "review"
    },
    "cost": {
      "mode": "off",
      "unknown": "review"
    },
    "recency": {
      "mode": "required",
      "unknown": "exclude"
    }
  },
  "order": {
    "salary": 30,
    "match": 35,
    "growth": 25,
    "worklife": 10
  },
  "auto": {
    "search": true,
    "analysis": true,
    "prepare": false,
    "send": false
  },
  "pauseOn": [
    "CAPTCHA ou autenticação",
    "Informação obrigatória desconhecida",
    "Limite de recursos incluídos",
    "Envio com resultado incerto"
  ]
};
const demo:RadarState={
  "schemaVersion": 1,
  "rules": {
    "name": "Demonstração",
    "minMatch": {
      "discover": 50,
      "recommend": 70,
      "send": 80
    },
    "weights": {
      "mandatory": 3,
      "desirable": 1
    },
    "desiredRoles": [
      "Operações",
      "Customer Operations",
      "Processos",
      "Planejamento",
      "Performance",
      "Backoffice"
    ],
    "excludedRoles": [],
    "areas": [
      "Operações",
      "Processos",
      "Planejamento",
      "Performance",
      "CX",
      "Fraude"
    ],
    "seniorities": [
      "Júnior",
      "Pleno"
    ],
    "sectors": [],
    "excludedSectors": [],
    "salaryFloor": 3000,
    "salaryTarget": 6000,
    "salaryAsk": 5000,
    "unknownSalary": "review",
    "contracts": [
      "CLT"
    ],
    "models": [
      "hybrid",
      "remote"
    ],
    "maxOnsiteDays": 3,
    "city": "São Paulo",
    "regions": [],
    "neighborhoods": [],
    "origin": {
      "label": "",
      "lat": null,
      "lng": null
    },
    "maxKm": 15,
    "maxMinutes": 60,
    "maxCommuteCost": 400,
    "recency": "24h",
    "customDays": 7,
    "favorites": [],
    "blocked": [],
    "targets": [],
    "platforms": [
      "LinkedIn",
      "Gupy",
      "InfoJobs",
      "Indeed",
      "Vagas.com",
      "Jobbol",
      "Pandapé"
    ],
    "days": [
      1,
      2,
      3,
      4,
      5
    ],
    "start": "14:00",
    "end": "16:00",
    "lastStart": "15:45",
    "dailyLimit": 10,
    "studyHours": 5,
    "criteria": {
      "role": {
        "mode": "preferred",
        "unknown": "review"
      },
      "area": {
        "mode": "preferred",
        "unknown": "review"
      },
      "seniority": {
        "mode": "preferred",
        "unknown": "review"
      },
      "sector": {
        "mode": "off",
        "unknown": "review"
      },
      "salary": {
        "mode": "required",
        "unknown": "review"
      },
      "contract": {
        "mode": "preferred",
        "unknown": "review"
      },
      "model": {
        "mode": "preferred",
        "unknown": "review"
      },
      "onsite": {
        "mode": "preferred",
        "unknown": "review"
      },
      "city": {
        "mode": "required",
        "unknown": "review"
      },
      "region": {
        "mode": "off",
        "unknown": "review"
      },
      "neighborhood": {
        "mode": "off",
        "unknown": "review"
      },
      "distance": {
        "mode": "off",
        "unknown": "review"
      },
      "commute": {
        "mode": "off",
        "unknown": "review"
      },
      "cost": {
        "mode": "off",
        "unknown": "review"
      },
      "recency": {
        "mode": "required",
        "unknown": "exclude"
      }
    },
    "order": {
      "salary": 30,
      "match": 35,
      "growth": 25,
      "worklife": 10
    },
    "auto": {
      "search": true,
      "analysis": true,
      "prepare": false,
      "send": false
    },
    "pauseOn": [
      "CAPTCHA ou autenticação",
      "Informação obrigatória desconhecida",
      "Limite de recursos incluídos",
      "Envio com resultado incerto"
    ]
  },
  "ruleVersion": 1,
  "versions": [
    {
      "version": 1,
      "at": "2026-10-19T20:35:00Z",
      "rules": {
        "name": "Demonstração",
        "minMatch": {
          "discover": 50,
          "recommend": 70,
          "send": 80
        },
        "weights": {
          "mandatory": 3,
          "desirable": 1
        },
        "desiredRoles": [
          "Operações",
          "Customer Operations",
          "Processos",
          "Planejamento",
          "Performance",
          "Backoffice"
        ],
        "excludedRoles": [],
        "areas": [
          "Operações",
          "Processos",
          "Planejamento",
          "Performance",
          "CX",
          "Fraude"
        ],
        "seniorities": [
          "Júnior",
          "Pleno"
        ],
        "sectors": [],
        "excludedSectors": [],
        "salaryFloor": 3000,
        "salaryTarget": 6000,
        "salaryAsk": 5000,
        "unknownSalary": "review",
        "contracts": [
          "CLT"
        ],
        "models": [
          "hybrid",
          "remote"
        ],
        "maxOnsiteDays": 3,
        "city": "São Paulo",
        "regions": [],
        "neighborhoods": [],
        "origin": {
          "label": "",
          "lat": null,
          "lng": null
        },
        "maxKm": 15,
        "maxMinutes": 60,
        "maxCommuteCost": 400,
        "recency": "24h",
        "customDays": 7,
        "favorites": [],
        "blocked": [],
        "targets": [],
        "platforms": [
          "LinkedIn",
          "Gupy",
          "InfoJobs",
          "Indeed",
          "Vagas.com",
          "Jobbol",
          "Pandapé"
        ],
        "days": [
          1,
          2,
          3,
          4,
          5
        ],
        "start": "14:00",
        "end": "16:00",
        "lastStart": "15:45",
        "dailyLimit": 10,
        "studyHours": 5,
        "criteria": {
          "role": {
            "mode": "preferred",
            "unknown": "review"
          },
          "area": {
            "mode": "preferred",
            "unknown": "review"
          },
          "seniority": {
            "mode": "preferred",
            "unknown": "review"
          },
          "sector": {
            "mode": "off",
            "unknown": "review"
          },
          "salary": {
            "mode": "required",
            "unknown": "review"
          },
          "contract": {
            "mode": "preferred",
            "unknown": "review"
          },
          "model": {
            "mode": "preferred",
            "unknown": "review"
          },
          "onsite": {
            "mode": "preferred",
            "unknown": "review"
          },
          "city": {
            "mode": "required",
            "unknown": "review"
          },
          "region": {
            "mode": "off",
            "unknown": "review"
          },
          "neighborhood": {
            "mode": "off",
            "unknown": "review"
          },
          "distance": {
            "mode": "off",
            "unknown": "review"
          },
          "commute": {
            "mode": "off",
            "unknown": "review"
          },
          "cost": {
            "mode": "off",
            "unknown": "review"
          },
          "recency": {
            "mode": "required",
            "unknown": "exclude"
          }
        },
        "order": {
          "salary": 30,
          "match": 35,
          "growth": 25,
          "worklife": 10
        },
        "auto": {
          "search": true,
          "analysis": true,
          "prepare": false,
          "send": false
        },
        "pauseOn": [
          "CAPTCHA ou autenticação",
          "Informação obrigatória desconhecida",
          "Limite de recursos incluídos",
          "Envio com resultado incerto"
        ]
      }
    }
  ],
  "presets": [],
  "paused": false,
  "jobs": [
    {
      "id": "ferrara",
      "company": "Empresa fictícia 1",
      "title": "Analista de Operações",
      "platform": "LinkedIn",
      "url": "https://example.com/jobs/ferrara",
      "publishedAt": "2026-10-14T12:00:00-03:00",
      "collectedAt": "2026-10-15T22:10:00Z",
      "group": "now",
      "area": "Operações",
      "seniority": "Júnior",
      "sector": null,
      "city": "São Paulo",
      "contract": "CLT",
      "model": "onsite",
      "onsiteDays": null,
      "salary": null,
      "benefits": "Exemplo fictício",
      "hours": "A confirmar",
      "requirements": [],
      "requirementsReviewed": false,
      "historicalMatch": 95,
      "growth": 30,
      "archived": true
    },
    {
      "id": "koletus",
      "company": "Empresa fictícia 2",
      "title": "Analista de Operações",
      "platform": "LinkedIn",
      "url": "https://example.com/jobs/koletus",
      "publishedAt": "2026-10-15T12:00:00-03:00",
      "collectedAt": "2026-10-15T22:10:00Z",
      "group": "now",
      "area": "Operações",
      "seniority": "Júnior",
      "sector": null,
      "city": "São Paulo",
      "contract": null,
      "model": "onsite",
      "onsiteDays": null,
      "salary": null,
      "benefits": "Exemplo fictício",
      "hours": "A confirmar",
      "requirements": [],
      "requirementsReviewed": false,
      "historicalMatch": 85,
      "growth": 30,
      "archived": true
    },
    {
      "id": "funchal",
      "company": "Empresa fictícia 3",
      "title": "Analista de Operações",
      "platform": "InfoJobs",
      "url": "https://example.com/jobs/funchal",
      "publishedAt": "2026-10-14T12:00:00-03:00",
      "collectedAt": "2026-10-15T22:10:00Z",
      "group": "now",
      "area": "Operações",
      "seniority": "Júnior",
      "sector": null,
      "city": "São Paulo",
      "contract": "CLT",
      "model": "onsite",
      "onsiteDays": null,
      "salary": null,
      "benefits": "Exemplo fictício",
      "hours": "A confirmar",
      "requirements": [],
      "requirementsReviewed": false,
      "historicalMatch": 95,
      "growth": 30,
      "archived": true
    },
    {
      "id": "vivovita",
      "company": "Empresa fictícia 4",
      "title": "Analista de Operações",
      "platform": "Gupy",
      "url": "https://example.com/jobs/vivovita",
      "publishedAt": "2026-10-14T12:00:00-03:00",
      "collectedAt": "2026-10-15T22:10:00Z",
      "group": "now",
      "area": "Operações",
      "seniority": "Júnior",
      "sector": null,
      "city": "São Paulo",
      "contract": "CLT",
      "model": "hybrid",
      "onsiteDays": null,
      "salary": null,
      "benefits": "Exemplo fictício",
      "hours": "A confirmar",
      "requirements": [],
      "requirementsReviewed": false,
      "historicalMatch": 85,
      "growth": 30,
      "archived": true
    },
    {
      "id": "housi",
      "company": "Empresa fictícia 5",
      "title": "Analista de Operações",
      "platform": "Indeed",
      "url": "https://example.com/jobs/housi",
      "publishedAt": null,
      "collectedAt": "2026-10-15T22:10:00Z",
      "group": "now",
      "area": "Operações",
      "seniority": "Júnior",
      "sector": null,
      "city": "São Paulo",
      "contract": "CLT",
      "model": "hybrid",
      "onsiteDays": 4,
      "salary": null,
      "benefits": "Exemplo fictício",
      "hours": "A confirmar",
      "requirements": [],
      "requirementsReviewed": false,
      "historicalMatch": 83,
      "growth": 30,
      "archived": true
    },
    {
      "id": "arena",
      "company": "Empresa fictícia 6",
      "title": "Analista de Operações",
      "platform": "InfoJobs",
      "url": "https://example.com/jobs/arena",
      "publishedAt": "2026-10-14T12:00:00-03:00",
      "collectedAt": "2026-10-15T22:10:00Z",
      "group": "now",
      "area": "Operações",
      "seniority": "Júnior",
      "sector": null,
      "city": "São Paulo",
      "contract": "CLT",
      "model": "onsite",
      "onsiteDays": null,
      "salary": null,
      "benefits": "Exemplo fictício",
      "hours": "A confirmar",
      "requirements": [],
      "requirementsReviewed": false,
      "historicalMatch": 85,
      "growth": 30,
      "archived": true
    },
    {
      "id": "tochatour",
      "company": "Empresa fictícia 7",
      "title": "Analista de Operações",
      "platform": "LinkedIn",
      "url": "https://example.com/jobs/tochatour",
      "publishedAt": "2026-10-15T12:00:00-03:00",
      "collectedAt": "2026-10-15T22:10:00Z",
      "group": "now",
      "area": "Operações",
      "seniority": "Júnior",
      "sector": null,
      "city": "São Paulo",
      "contract": "CLT",
      "model": "onsite",
      "onsiteDays": null,
      "salary": null,
      "benefits": "Exemplo fictício",
      "hours": "A confirmar",
      "requirements": [],
      "requirementsReviewed": false,
      "historicalMatch": 95,
      "growth": 30,
      "archived": true
    },
    {
      "id": "luciana",
      "company": "Empresa fictícia 8",
      "title": "Analista de Operações",
      "platform": "LinkedIn",
      "url": "https://example.com/jobs/luciana",
      "publishedAt": "2026-10-15T12:00:00-03:00",
      "collectedAt": "2026-10-15T22:10:00Z",
      "group": "now",
      "area": "Operações",
      "seniority": "Júnior",
      "sector": null,
      "city": "São Paulo",
      "contract": null,
      "model": "onsite",
      "onsiteDays": null,
      "salary": null,
      "benefits": "Exemplo fictício",
      "hours": "A confirmar",
      "requirements": [],
      "requirementsReviewed": false,
      "historicalMatch": 85,
      "growth": 30,
      "archived": true
    },
    {
      "id": "qibit",
      "company": "Empresa fictícia 9",
      "title": "Analista de Operações",
      "platform": "LinkedIn",
      "url": "https://example.com/jobs/qibit",
      "publishedAt": "2026-10-15T12:00:00-03:00",
      "collectedAt": "2026-10-15T22:10:00Z",
      "group": "now",
      "area": "Operações",
      "seniority": "Júnior",
      "sector": null,
      "city": "São Paulo",
      "contract": "PJ",
      "model": "hybrid",
      "onsiteDays": 4,
      "salary": null,
      "benefits": "Exemplo fictício",
      "hours": "A confirmar",
      "requirements": [],
      "requirementsReviewed": false,
      "historicalMatch": 85,
      "growth": 30,
      "archived": true
    },
    {
      "id": "bambini",
      "company": "Empresa fictícia 10",
      "title": "Analista de Operações",
      "platform": "InfoJobs",
      "url": "https://example.com/jobs/bambini",
      "publishedAt": "2026-10-15T12:00:00-03:00",
      "collectedAt": "2026-10-15T22:10:00Z",
      "group": "now",
      "area": "Operações",
      "seniority": "Júnior",
      "sector": null,
      "city": "São Paulo",
      "contract": "CLT",
      "model": "onsite",
      "onsiteDays": null,
      "salary": null,
      "benefits": "Exemplo fictício",
      "hours": "A confirmar",
      "requirements": [],
      "requirementsReviewed": false,
      "historicalMatch": 85,
      "growth": 30,
      "archived": true
    },
    {
      "id": "attus",
      "company": "Empresa fictícia 11",
      "title": "Analista de Operações",
      "area": "Operações",
      "url": "https://example.com/jobs/attus",
      "group": "now",
      "model": "onsite",
      "platform": "Gupy",
      "publishedAt": null,
      "collectedAt": "2026-10-19T20:35:00Z",
      "seniority": "Pleno",
      "sector": "Tecnologia jurídica",
      "city": "São Paulo",
      "contract": null,
      "onsiteDays": null,
      "salary": null,
      "benefits": "Exemplo fictício",
      "hours": "A confirmar",
      "requirements": [
        {
          "skill": "Indicadores / KPIs",
          "status": "met",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/attus",
          "level": "Conhecimento",
          "mandatory": true,
          "category": "hard",
          "knockout": false
        },
        {
          "skill": "Excel",
          "status": "met",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/attus",
          "level": "Fórmulas e tabelas dinâmicas",
          "mandatory": true,
          "category": "hard",
          "knockout": false
        },
        {
          "skill": "Power BI",
          "status": "partial",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/attus",
          "level": "Dashboards",
          "mandatory": true,
          "category": "hard",
          "knockout": false
        },
        {
          "skill": "Automação e IA",
          "status": "met",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/attus",
          "level": "Conhecimento",
          "mandatory": true,
          "category": "hard",
          "knockout": false
        },
        {
          "skill": "Gestão de incidentes",
          "status": "met",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/attus",
          "level": "Noções",
          "mandatory": true,
          "category": "hard",
          "knockout": false
        },
        {
          "skill": "Gestão de projetos",
          "status": "partial",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/attus",
          "level": "Noções",
          "mandatory": true,
          "category": "hard",
          "knockout": false
        },
        {
          "skill": "Análise financeira",
          "status": "unknown",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/attus",
          "level": "Básica",
          "mandatory": true,
          "category": "hard",
          "knockout": false
        },
        {
          "skill": "Comunicação executiva",
          "status": "unknown",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/attus",
          "level": "Sínteses e relatórios",
          "mandatory": true,
          "category": "soft",
          "knockout": false
        }
      ],
      "requirementsReviewed": true,
      "growth": 80
    },
    {
      "id": "liga",
      "company": "Empresa fictícia 12",
      "title": "Analista de Processos",
      "area": "Processos",
      "url": "https://example.com/jobs/liga",
      "group": "next",
      "model": "hybrid",
      "platform": "Gupy",
      "publishedAt": null,
      "collectedAt": "2026-10-19T20:35:00Z",
      "seniority": "Pleno",
      "sector": null,
      "city": "São Paulo",
      "contract": null,
      "onsiteDays": null,
      "salary": null,
      "benefits": "Exemplo fictício",
      "hours": "A confirmar",
      "requirements": [
        {
          "skill": "Graduação concluída",
          "status": "absent",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/liga",
          "level": "Concluída",
          "mandatory": true,
          "category": "formal",
          "knockout": true
        },
        {
          "skill": "Excel",
          "status": "met",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/liga",
          "level": "Avançado",
          "mandatory": true,
          "category": "hard",
          "knockout": false
        },
        {
          "skill": "Power BI",
          "status": "partial",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/liga",
          "level": "Análises e construção",
          "mandatory": true,
          "category": "hard",
          "knockout": false
        },
        {
          "skill": "BPMN",
          "status": "unknown",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/liga",
          "level": "Domínio",
          "mandatory": true,
          "category": "hard",
          "knockout": false
        },
        {
          "skill": "SAP / ERP",
          "status": "unknown",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/liga",
          "level": "Implementação",
          "mandatory": true,
          "category": "hard",
          "knockout": false
        },
        {
          "skill": "Métodos ágeis",
          "status": "unknown",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/liga",
          "level": "Kanban / Scrum / OKR",
          "mandatory": true,
          "category": "hard",
          "knockout": false
        },
        {
          "skill": "Melhoria de processos",
          "status": "met",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/liga",
          "level": "Conhecimento",
          "mandatory": true,
          "category": "hard",
          "knockout": false
        }
      ],
      "requirementsReviewed": true,
      "growth": 80
    },
    {
      "id": "ibs",
      "company": "Empresa fictícia 13",
      "title": "Analista de Operações",
      "area": "Operações",
      "url": "https://example.com/jobs/ibs",
      "group": "next",
      "model": "hybrid",
      "platform": "Gupy",
      "publishedAt": "2026-09-18T12:00:00-03:00",
      "collectedAt": "2026-10-19T20:35:00Z",
      "seniority": "Pleno",
      "sector": null,
      "city": "São Paulo",
      "contract": null,
      "onsiteDays": 4,
      "salary": null,
      "benefits": "Exemplo fictício",
      "hours": "A confirmar",
      "requirements": [
        {
          "skill": "Graduação concluída",
          "status": "absent",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/ibs",
          "level": "Concluída",
          "mandatory": true,
          "category": "formal",
          "knockout": true
        },
        {
          "skill": "Operações",
          "status": "met",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/ibs",
          "level": "Conhecimento",
          "mandatory": true,
          "category": "hard",
          "knockout": false
        },
        {
          "skill": "CRM / automação de marketing",
          "status": "unknown",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/ibs",
          "level": "Conhecimento",
          "mandatory": true,
          "category": "hard",
          "knockout": false
        },
        {
          "skill": "Inglês",
          "status": "partial",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/ibs",
          "level": "Intermediário ou leitura técnica",
          "mandatory": true,
          "category": "formal",
          "knockout": false
        },
        {
          "skill": "Power BI",
          "status": "met",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/ibs",
          "level": "Familiaridade",
          "mandatory": false,
          "category": "hard",
          "knockout": false
        },
        {
          "skill": "SQL",
          "status": "met",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/ibs",
          "level": "Básico",
          "mandatory": false,
          "category": "hard",
          "knockout": false
        },
        {
          "skill": "APIs",
          "status": "met",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/ibs",
          "level": "Familiaridade",
          "mandatory": false,
          "category": "hard",
          "knockout": false
        }
      ],
      "requirementsReviewed": true,
      "growth": 80
    },
    {
      "id": "gol",
      "company": "Empresa fictícia 14",
      "title": "Analista de Processos",
      "area": "Processos",
      "url": "https://example.com/jobs/gol",
      "group": "next",
      "model": "hybrid",
      "platform": "Gupy",
      "publishedAt": null,
      "collectedAt": "2026-10-19T20:35:00Z",
      "seniority": "Pleno",
      "sector": null,
      "city": "São Paulo",
      "contract": null,
      "onsiteDays": 4,
      "salary": null,
      "benefits": "Exemplo fictício",
      "hours": "A confirmar",
      "requirements": [
        {
          "skill": "Graduação concluída",
          "status": "absent",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/gol",
          "level": "Concluída",
          "mandatory": true,
          "category": "formal",
          "knockout": true
        },
        {
          "skill": "Excel",
          "status": "met",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/gol",
          "level": "Avançado",
          "mandatory": true,
          "category": "hard",
          "knockout": false
        },
        {
          "skill": "Power BI",
          "status": "met",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/gol",
          "level": "Visualização",
          "mandatory": true,
          "category": "hard",
          "knockout": false
        },
        {
          "skill": "Indicadores / KPIs",
          "status": "met",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/gol",
          "level": "Conhecimento",
          "mandatory": true,
          "category": "hard",
          "knockout": false
        },
        {
          "skill": "BPMN",
          "status": "unknown",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/gol",
          "level": "Mapeamento",
          "mandatory": true,
          "category": "hard",
          "knockout": false
        },
        {
          "skill": "PMO",
          "status": "unknown",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/gol",
          "level": "Conhecimento",
          "mandatory": true,
          "category": "hard",
          "knockout": false
        },
        {
          "skill": "SQL",
          "status": "partial",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/gol",
          "level": "Manipulação de bases",
          "mandatory": false,
          "category": "hard",
          "knockout": false
        },
        {
          "skill": "Inglês",
          "status": "partial",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/gol",
          "level": "Diferencial",
          "mandatory": false,
          "category": "formal",
          "knockout": false
        },
        {
          "skill": "Green Belt",
          "status": "unknown",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/gol",
          "level": "Certificação",
          "mandatory": false,
          "category": "formal",
          "knockout": false
        }
      ],
      "requirementsReviewed": true,
      "growth": 80
    },
    {
      "id": "alares",
      "company": "Empresa fictícia 15",
      "title": "Analista de BI",
      "area": "BI",
      "url": "https://example.com/jobs/alares",
      "group": "reference",
      "model": "onsite",
      "platform": "Gupy",
      "publishedAt": null,
      "collectedAt": "2026-10-19T20:35:00Z",
      "seniority": "Pleno",
      "sector": null,
      "city": "São Paulo",
      "contract": null,
      "onsiteDays": null,
      "salary": null,
      "benefits": "Exemplo fictício",
      "hours": "A confirmar",
      "requirements": [
        {
          "skill": "Graduação concluída",
          "status": "absent",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/alares",
          "level": "Concluída",
          "mandatory": true,
          "category": "formal",
          "knockout": true
        },
        {
          "skill": "Excel",
          "status": "met",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/alares",
          "level": "Avançado",
          "mandatory": true,
          "category": "hard",
          "knockout": false
        },
        {
          "skill": "SQL",
          "status": "partial",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/alares",
          "level": "Consultas",
          "mandatory": true,
          "category": "hard",
          "knockout": false
        },
        {
          "skill": "Power BI",
          "status": "partial",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/alares",
          "level": "Análises",
          "mandatory": true,
          "category": "hard",
          "knockout": false
        },
        {
          "skill": "Operação de call center",
          "status": "met",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/alares",
          "level": "Vivência",
          "mandatory": false,
          "category": "hard",
          "knockout": false
        },
        {
          "skill": "VBA",
          "status": "unknown",
          "evidence": "Fixture sintética para validar o motor de aderência.",
          "source": "https://example.com/jobs/alares",
          "level": "Intermediário",
          "mandatory": false,
          "category": "hard",
          "knockout": false
        }
      ],
      "requirementsReviewed": true,
      "growth": 80
    }
  ],
  "applications": [
    {
      "id": "hist-ferrara",
      "jobId": "ferrara",
      "status": "confirmed",
      "confirmedAt": "2026-10-15T22:10:00Z",
      "historical": true,
      "proof": "Fixture sintética — nenhum envio real.",
      "proofText": "Resultado fictício usado exclusivamente em testes.",
      "cv": "curriculo-exemplo.pdf"
    },
    {
      "id": "hist-koletus",
      "jobId": "koletus",
      "status": "confirmed",
      "confirmedAt": "2026-10-15T22:10:00Z",
      "historical": true,
      "proof": "Fixture sintética — nenhum envio real.",
      "proofText": "Resultado fictício usado exclusivamente em testes.",
      "cv": "curriculo-exemplo.pdf"
    },
    {
      "id": "hist-funchal",
      "jobId": "funchal",
      "status": "confirmed",
      "confirmedAt": "2026-10-15T22:10:00Z",
      "historical": true,
      "proof": "Fixture sintética — nenhum envio real.",
      "proofText": "Resultado fictício usado exclusivamente em testes.",
      "cv": "curriculo-exemplo.pdf"
    },
    {
      "id": "hist-vivovita",
      "jobId": "vivovita",
      "status": "confirmed",
      "confirmedAt": "2026-10-15T22:10:00Z",
      "historical": true,
      "proof": "Fixture sintética — nenhum envio real.",
      "proofText": "Resultado fictício usado exclusivamente em testes.",
      "cv": "curriculo-exemplo.pdf"
    },
    {
      "id": "hist-housi",
      "jobId": "housi",
      "status": "confirmed",
      "confirmedAt": "2026-10-15T22:10:00Z",
      "historical": true,
      "proof": "Fixture sintética — nenhum envio real.",
      "proofText": "Resultado fictício usado exclusivamente em testes.",
      "cv": "curriculo-exemplo.pdf"
    },
    {
      "id": "hist-arena",
      "jobId": "arena",
      "status": "confirmed",
      "confirmedAt": "2026-10-15T22:10:00Z",
      "historical": true,
      "proof": "Fixture sintética — nenhum envio real.",
      "proofText": "Resultado fictício usado exclusivamente em testes.",
      "cv": "curriculo-exemplo.pdf"
    },
    {
      "id": "hist-tochatour",
      "jobId": "tochatour",
      "status": "confirmed",
      "confirmedAt": "2026-10-15T22:10:00Z",
      "historical": true,
      "proof": "Fixture sintética — nenhum envio real.",
      "proofText": "Resultado fictício usado exclusivamente em testes.",
      "cv": "curriculo-exemplo.pdf"
    },
    {
      "id": "hist-luciana",
      "jobId": "luciana",
      "status": "confirmed",
      "confirmedAt": "2026-10-15T22:10:00Z",
      "historical": true,
      "proof": "Fixture sintética — nenhum envio real.",
      "proofText": "Resultado fictício usado exclusivamente em testes.",
      "cv": "curriculo-exemplo.pdf"
    },
    {
      "id": "hist-qibit",
      "jobId": "qibit",
      "status": "confirmed",
      "confirmedAt": "2026-10-15T22:10:00Z",
      "historical": true,
      "proof": "Fixture sintética — nenhum envio real.",
      "proofText": "Resultado fictício usado exclusivamente em testes.",
      "cv": "curriculo-exemplo.pdf"
    },
    {
      "id": "hist-bambini",
      "jobId": "bambini",
      "status": "confirmed",
      "confirmedAt": "2026-10-15T22:10:00Z",
      "historical": true,
      "proof": "Fixture sintética — nenhum envio real.",
      "proofText": "Resultado fictício usado exclusivamente em testes.",
      "cv": "curriculo-exemplo.pdf"
    }
  ],
  "tasks": [],
  "messages": [],
  "events": [],
  "profile": {
    "name": "Pessoa Exemplo",
    "headline": "Perfil de demonstração",
    "summary": "Dados fictícios para explorar o painel.",
    "education": "Curso de exemplo em andamento.",
    "skills": [
      {
        "name": "Excel",
        "category": "hard",
        "level": "Exemplo",
        "evidence": "Fixture sintética."
      }
    ],
    "courses": [],
    "cases": [],
    "projects": [],
    "review": [],
    "cvPolicy": "Preencha apenas informações verificadas antes de usar documentos pessoais."
  },
  "documents": [],
  "agent": {
    "lastSeen": null,
    "lastResult": "Aguardando validação da conexão com o agente.",
    "lease": null,
    "reservation": null,
    "integrations": {
      "LinkedIn": {
        "status": "pending",
        "note": "Integração não configurada nesta cópia."
      },
      "Gupy": {
        "status": "pending",
        "note": "Integração não configurada nesta cópia."
      },
      "InfoJobs": {
        "status": "pending",
        "note": "Integração não configurada nesta cópia."
      },
      "Indeed": {
        "status": "pending",
        "note": "Integração não configurada nesta cópia."
      },
      "Vagas.com": {
        "status": "pending",
        "note": "Integração não configurada nesta cópia."
      },
      "Jobbol": {
        "status": "pending",
        "note": "Integração não configurada nesta cópia."
      },
      "Pandapé": {
        "status": "pending",
        "note": "Integração não configurada nesta cópia."
      },
      "Gmail": {
        "status": "pending",
        "note": "Integração não configurada nesta cópia."
      },
      "Agenda": {
        "status": "pending",
        "note": "Integração não configurada nesta cópia."
      }
    },
    "schedule": {
      "status": "pending",
      "fingerprint": "{\"days\":[1,2,3,4,5],\"start\":\"14:00\",\"end\":\"16:00\",\"lastStart\":\"15:45\"}"
    }
  },
  "audit": [
    {
      "id": "demo",
      "at": "2026-10-19T20:35:00Z",
      "action": "demo_seed",
      "note": "Dados inteiramente fictícios para testes; não representam candidaturas reais."
    }
  ]
};
export function seedState():RadarState{return structuredClone(demo);}
export const resources=[
  {
    "skill": "SQL",
    "name": "Consultar e modificar dados com Transact-SQL",
    "url": "https://learn.microsoft.com/pt-br/training/paths/get-started-querying-with-transact-sql/",
    "provider": "Microsoft Learn",
    "cost": "Conteúdo gratuito; não inclui exame pago.",
    "duration": "6 módulos; duração total não consolidada",
    "prerequisite": "Familiaridade com tabelas de dados",
    "deliverable": "Criar consultas JOIN, GROUP BY e análise de SLA com dados fictícios; publicar consultas e conclusões.",
    "checked": "19/10/2026"
  },
  {
    "skill": "Power BI",
    "name": "DAX em modelos semânticos",
    "url": "https://learn.microsoft.com/pt-br/training/paths/dax-power-bi/",
    "provider": "Microsoft Learn",
    "cost": "Conteúdo gratuito; certificação não incluída.",
    "duration": "4 módulos",
    "prerequisite": "Página não exige pré-requisitos; prática em Power BI recomendada.",
    "deliverable": "Dashboard de backlog e SLA com medidas documentadas e explicação das decisões.",
    "checked": "19/10/2026"
  },
  {
    "skill": "Inglês",
    "name": "LearnEnglish — recursos gratuitos",
    "url": "https://learnenglish.britishcouncil.org/free-resources",
    "provider": "British Council",
    "cost": "Recursos gratuitos; cursos pagos separados.",
    "duration": "Autodirigido; sem duração única publicada",
    "prerequisite": "Selecionar nível após teste de nivelamento",
    "deliverable": "Apresentar um case operacional em dois minutos e ler uma documentação técnica por semana.",
    "checked": "19/10/2026"
  }
];
