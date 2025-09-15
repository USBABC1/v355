import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      segment, 
      product, 
      price, 
      revenue, 
      targetAudience, 
      pains, 
      desires, 
      demographics, 
      psychographics, 
      context 
    } = body

    // Validate required fields
    if (!segment || !product || !targetAudience) {
      return NextResponse.json(
        { error: 'Segmento, produto e público-alvo são obrigatórios' },
        { status: 400 }
      )
    }

    // Initialize ZAI SDK
    const zai = await ZAI.create()

    // Create analysis prompt
    const analysisPrompt = `
    Você é um especialista em análise de mercado do sistema ARQV Enhanced v3.0.
    
    Analise os seguintes dados e forneça insights estratégicos:
    
    Segmento: ${segment}
    Produto/Serviço: ${product}
    Preço: ${price || 'Não informado'}
    Objetivo de Receita: ${revenue || 'Não informado'}
    
    Público-Alvo:
    ${targetAudience}
    
    Dores:
    ${pains || 'Não informado'}
    
    Desejos:
    ${desires || 'Não informado'}
    
    Características Demográficas:
    ${demographics || 'Não informado'}
    
    Características Psicográficas:
    ${psychographics || 'Não informado'}
    
    Contexto Adicional:
    ${context || 'Não informado'}
    
    Forneça uma análise completa incluindo:
    1. Visão geral do mercado
    2. Perfil do público-alvo detalhado
    3. Oportunidades identificadas
    4. Desafios e riscos
    5. Recomendações estratégicas
    
    Responda em formato JSON com a seguinte estrutura:
    {
      "marketOverview": {
        "size": "string",
        "growth": "string",
        "trends": ["string"],
        "competition": "string"
      },
      "targetAudience": {
        "profile": "string",
        "behaviors": ["string"],
        "preferences": ["string"],
        "painPoints": ["string"],
        "motivations": ["string"]
      },
      "opportunities": [
        {
          "title": "string",
          "description": "string",
          "potential": "string"
        }
      ],
      "challenges": [
        {
          "title": "string",
          "description": "string",
          "severity": "string"
        }
      ],
      "recommendations": [
        {
          "title": "string",
          "description": "string",
          "priority": "string"
        }
      ]
    }
    `

    // Generate analysis using ZAI
    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'Você é um especialista em análise de mercado do ARQV Enhanced v3.0, fornecendo insights estratégicos baseados em dados reais.'
        },
        {
          role: 'user',
          content: analysisPrompt
        }
      ],
      max_tokens: 4000,
      temperature: 0.7
    })

    const analysisContent = completion.choices[0]?.message?.content

    if (!analysisContent) {
      throw new Error('Falha ao gerar análise')
    }

    // Parse the JSON response
    let analysisData
    try {
      analysisData = JSON.parse(analysisContent)
    } catch (parseError) {
      console.error('Error parsing analysis response:', parseError)
      // Return raw content if JSON parsing fails
      analysisData = {
        rawAnalysis: analysisContent,
        message: 'Análise gerada, mas formato JSON inválido. Verifique o conteúdo bruto.'
      }
    }

    // Return the analysis
    return NextResponse.json({
      success: true,
      data: analysisData,
      timestamp: new Date().toISOString(),
      sessionId: generateSessionId()
    })

  } catch (error) {
    console.error('Analysis API error:', error)
    return NextResponse.json(
      { 
        error: 'Erro ao processar análise',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    )
  }
}

function generateSessionId(): string {
  return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}