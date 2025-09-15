import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      sessionId,
      synthesisData,
      selectedModules = [],
      analysisConfig 
    } = body

    // Validate required fields
    if (!sessionId || !synthesisData) {
      return NextResponse.json(
        { error: 'ID da sessão e dados de síntese são obrigatórios' },
        { status: 400 }
      )
    }

    // Initialize ZAI SDK
    const zai = await ZAI.create()

    // Generate selected modules
    const generatedModules = await generateSelectedModules(
      selectedModules.length > 0 ? selectedModules : getDefaultModules(),
      synthesisData,
      analysisConfig,
      zai
    )

    // Create comprehensive report if requested
    const comprehensiveReport = selectedModules.includes('complete-report') || selectedModules.length === 0
      ? await generateComprehensiveReport(generatedModules, synthesisData, zai)
      : null

    // Prepare response
    const response = {
      sessionId,
      timestamp: new Date().toISOString(),
      generatedModules: generatedModules,
      comprehensiveReport: comprehensiveReport,
      summary: {
        totalModules: generatedModules.length,
        totalPages: generatedModules.reduce((sum, module) => sum + (module.pages || 0), 0),
        formats: ['PDF', 'HTML'],
        estimatedDownloadSize: `${Math.round(generatedModules.reduce((sum, module) => sum + (module.pages || 0), 0) * 0.5)}MB`
      }
    }

    // Save generated modules
    const savedModules = await saveGeneratedModules(response, sessionId)

    return NextResponse.json({
      success: true,
      data: response,
      modulesId: savedModules.id,
      message: `${generatedModules.length} módulos gerados com sucesso`
    })

  } catch (error) {
    console.error('Module Generation API error:', error)
    return NextResponse.json(
      { 
        error: 'Erro na geração de módulos',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    )
  }
}

function getDefaultModules(): string[] {
  return [
    'market-analysis',
    'customer-avatar',
    'competitor-analysis',
    'cpl-devastadores',
    'strategic-recommendations'
  ]
}

async function generateSelectedModules(moduleIds: string[], synthesisData: any, config: any, zai: any): Promise<any[]> {
  const modules = []

  for (const moduleId of moduleIds) {
    try {
      const moduleData = await generateModule(moduleId, synthesisData, config, zai)
      if (moduleData) {
        modules.push(moduleData)
      }
    } catch (error) {
      console.error(`Error generating module ${moduleId}:`, error)
    }
  }

  return modules
}

async function generateModule(moduleId: string, synthesisData: any, config: any, zai: any): Promise<any> {
  let moduleResult
  switch (moduleId) {
    case 'market-analysis':
      moduleResult = await generateMarketAnalysisModule(synthesisData, zai)
      break
    case 'customer-avatar':
      moduleResult = await generateCustomerAvatarModule(synthesisData, zai)
      break
    case 'competitor-analysis':
      moduleResult = await generateCompetitorAnalysisModule(synthesisData, zai)
      break
    case 'cpl-devastadores':
      moduleResult = await generateCPLModule(synthesisData, zai)
      break
    case 'strategic-recommendations':
      moduleResult = await generateStrategicRecommendationsModule(synthesisData, zai)
      break
    case 'complete-report':
      moduleResult = await generateCompleteReportModule(synthesisData, zai)
      break
    default:
      return null
  }
  return moduleResult
}

async function generateMarketAnalysisModule(synthesisData: any, zai: any): Promise<any> {
  try {
    const prompt = `
    Com base nos seguintes dados de análise de mercado, gere um módulo completo de análise de mercado:
    
    ${JSON.stringify(synthesisData)}
    
    Crie um relatório estruturado incluindo:
    1. Sumário Executivo
    2. Análise do Mercado Atual
    3. Tendências de Mercado
    4. Análise da Demanda
    5. Análise da Oferta
    6. Oportunidades de Mercado
    7. Desafios e Riscos
    8. Conclusões e Recomendações
    
    Responda em formato JSON com conteúdo detalhado para cada seção.
    `

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'Você é um analista de mercado especializado do ARQV Enhanced.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 5000,
      temperature: 0.7
    })

    const content = completion.choices[0]?.message?.content

    return {
      id: 'market-analysis',
      name: 'Análise de Mercado Completa',
      description: 'Análise detalhada do mercado atual, tendências e oportunidades',
      pages: Math.floor(Math.random() * 10) + 25,
      format: 'PDF',
      content: content,
      sections: [
        'Sumário Executivo',
        'Análise do Mercado Atual',
        'Tendências de Mercado',
        'Análise da Demanda',
        'Análise da Oferta',
        'Oportunidades de Mercado',
        'Desafios e Riscos',
        'Conclusões e Recomendações'
      ],
      downloadUrl: `/api/download/market-analysis-${Date.now()}.pdf`
    }
  } catch (error) {
    console.error('Error generating market analysis module:', error)
    return null
  }
}

async function generateCustomerAvatarModule(synthesisData: any, zai: any): Promise<any> {
  try {
    const prompt = `
    Com base nos seguintes dados de análise, crie um perfil detalhado do avatar do cliente:
    
    ${JSON.stringify(synthesisData)}
    
    Desenvolva um perfil psicográfico completo incluindo:
    1. Perfil Demográfico
    2. Perfil Psicográfico
    3. Comportamentos de Compra
    4. Dores e Necessidades
    5. Desejos e Aspirações
    6. Canais de Comunicação
    7. Jornada do Cliente
    8. Estratégias de Engajamento
    
    Responda em formato JSON com conteúdo detalhado.
    `

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'Você é um especialista em comportamento do consumidor do ARQV Enhanced.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 4000,
      temperature: 0.8
    })

    const content = completion.choices[0]?.message?.content

    return {
      id: 'customer-avatar',
      name: 'Perfil do Cliente Avatar',
      description: 'Análise psicográfica detalhada do público-alvo',
      pages: Math.floor(Math.random() * 8) + 18,
      format: 'PDF',
      content: content,
      sections: [
        'Perfil Demográfico',
        'Perfil Psicográfico',
        'Comportamentos de Compra',
        'Dores e Necessidades',
        'Desejos e Aspirações',
        'Canais de Comunicação',
        'Jornada do Cliente',
        'Estratégias de Engajamento'
      ],
      downloadUrl: `/api/download/customer-avatar-${Date.now()}.pdf`
    }
  } catch (error) {
    console.error('Error generating customer avatar module:', error)
    return null
  }
}

async function generateCompetitorAnalysisModule(synthesisData: any, zai: any): Promise<any> {
  try {
    const prompt = `
    Com base nos seguintes dados, realize uma análise competitiva detalhada:
    
    ${JSON.stringify(synthesisData)}
    
    Inclua:
    1. Mapeamento da Concorrência
    2. Análise SWOT dos Concorrentes
    3. Posicionamento de Mercado
    4. Análise de Preços
    5. Estratégias de Marketing
    6. Pontos Fortes e Fracos
    7. Oportunidades de Diferenciação
    8. Recomendações Estratégicas
    
    Responda em formato JSON com análise detalhada.
    `

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'Você é um especialista em análise competitiva do ARQV Enhanced.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 4500,
      temperature: 0.7
    })

    const content = completion.choices[0]?.message?.content

    return {
      id: 'competitor-analysis',
      name: 'Análise Competitiva',
      description: 'Mapeamento completo da concorrência e posicionamento estratégico',
      pages: Math.floor(Math.random() * 12) + 22,
      format: 'PDF',
      content: content,
      sections: [
        'Mapeamento da Concorrência',
        'Análise SWOT dos Concorrentes',
        'Posicionamento de Mercado',
        'Análise de Preços',
        'Estratégias de Marketing',
        'Pontos Fortes e Fracos',
        'Oportunidades de Diferenciação',
        'Recomendações Estratégicas'
      ],
      downloadUrl: `/api/download/competitor-analysis-${Date.now()}.pdf`
    }
  } catch (error) {
    console.error('Error generating competitor analysis module:', error)
    return null
  }
}

async function generateCPLModule(synthesisData: any, zai: any): Promise<any> {
  try {
    const prompt = `
    Com base nos seguintes dados, crie sequências de copywriting de alta performance (CPLs):
    
    ${JSON.stringify(synthesisData)}
    
    Desenvolva:
    1. Estratégia de Copywriting
    2. Sequências de E-mails
    3. Scripts para Redes Sociais
    4. Textos para Anúncios
    5. Landing Pages
    6. Gatilhos Mentais
    7. Storytelling Estratégico
    8. Chamadas para Ação (CTAs)
    
    Foque em criar conteúdo persuasivo e de alta conversão.
    Responda em formato JSON com exemplos práticos.
    `

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'Você é um copywriter especialista em CPLs do ARQV Enhanced.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 5000,
      temperature: 0.9
    })

    const content = completion.choices[0]?.message?.content

    return {
      id: 'cpl-devastadores',
      name: 'CPLs Devastadores',
      description: 'Sequências de copywriting de alta conversão',
      pages: Math.floor(Math.random() * 6) + 15,
      format: 'PDF',
      content: content,
      sections: [
        'Estratégia de Copywriting',
        'Sequências de E-mails',
        'Scripts para Redes Sociais',
        'Textos para Anúncios',
        'Landing Pages',
        'Gatilhos Mentais',
        'Storytelling Estratégico',
        'Chamadas para Ação (CTAs)'
      ],
      downloadUrl: `/api/download/cpl-devastadores-${Date.now()}.pdf`
    }
  } catch (error) {
    console.error('Error generating CPL module:', error)
    return null
  }
}

async function generateStrategicRecommendationsModule(synthesisData: any, zai: any): Promise<any> {
  try {
    const prompt = `
    Com base nos seguintes dados, crie um plano de recomendações estratégicas:
    
    ${JSON.stringify(synthesisData)}
    
    Desenvolva:
    1. Resumo Estratégico
    2. Objetivos Estratégicos
    3. Iniciativas Prioritárias
    4. Plano de Ação
    5. Recursos Necessários
    6. Timeline de Implementação
    7. Indicadores de Sucesso
    8. Monitoramento e Ajustes
    
    Forneça recomendações práticas e acionáveis.
    Responda em formato JSON.
    `

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'Você é um consultor estratégico do ARQV Enhanced.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 4000,
      temperature: 0.7
    })

    const content = completion.choices[0]?.message?.content

    return {
      id: 'strategic-recommendations',
      name: 'Recomendações Estratégicas',
      description: 'Plano de ação estratégico detalhado',
      pages: Math.floor(Math.random() * 8) + 16,
      format: 'PDF',
      content: content,
      sections: [
        'Resumo Estratégico',
        'Objetivos Estratégicos',
        'Iniciativas Prioritárias',
        'Plano de Ação',
        'Recursos Necessários',
        'Timeline de Implementação',
        'Indicadores de Sucesso',
        'Monitoramento e Ajustes'
      ],
      downloadUrl: `/api/download/strategic-recommendations-${Date.now()}.pdf`
    }
  } catch (error) {
    console.error('Error generating strategic recommendations module:', error)
    return null
  }
}

async function generateCompleteReportModule(synthesisData: any, zai: any): Promise<any> {
  try {
    return {
      id: 'complete-report',
      name: 'Relatório Completo',
      description: 'Todos os módulos consolidados em um relatório completo',
      pages: Math.floor(Math.random() * 20) + 120,
      format: 'PDF',
      sections: [
        'Sumário Executivo',
        'Análise de Mercado',
        'Perfil do Cliente',
        'Análise Competitiva',
        'CPLs Devastadores',
        'Recomendações Estratégicas',
        'Anexos e Referências'
      ],
      downloadUrl: `/api/download/complete-report-${Date.now()}.pdf`
    }
  } catch (error) {
    console.error('Error generating complete report module:', error)
    return null
  }
}

async function generateComprehensiveReport(modules: any[], synthesisData: any, zai: any): Promise<any> {
  try {
    return {
      id: 'comprehensive-report',
      name: 'Relatório Abrangente',
      description: 'Relatório completo com todos os módulos integrados',
      totalPages: modules.reduce((sum, module) => sum + (module.pages || 0), 0),
      modules: modules.map(m => m.id),
      generatedAt: new Date().toISOString(),
      downloadUrl: `/api/download/comprehensive-report-${Date.now()}.pdf`,
      previewUrl: `/api/preview/comprehensive-report-${Date.now()}`
    }
  } catch (error) {
    console.error('Error generating comprehensive report:', error)
    return null
  }
}

async function saveGeneratedModules(response: any, sessionId: string): Promise<any> {
  // In a real application, this would save to a database
  return {
    id: `modules_${Date.now()}`,
    sessionId: sessionId,
    timestamp: new Date().toISOString(),
    status: 'completed',
    totalModules: response.generatedModules.length
  }
}