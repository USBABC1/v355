"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  Search, 
  Brain, 
  FileText, 
  BarChart3, 
  Users, 
  Target, 
  TrendingUp, 
  Shield,
  Zap,
  Database,
  Globe,
  Lightbulb,
  Rocket,
  Eye,
  MessageSquare
} from "lucide-react"

export default function Home() {
  const [activeTab, setActiveTab] = useState("config")
  const [analysisProgress, setAnalysisProgress] = useState(0)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  
  const [formData, setFormData] = useState({
    segment: "",
    product: "",
    price: "",
    revenue: "",
    targetAudience: "",
    pains: "",
    desires: "",
    demographics: "",
    psychographics: "",
    context: ""
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const startAnalysis = async (step: string) => {
    setIsAnalyzing(true)
    setAnalysisProgress(0)
    
    // Simulate progress
    const interval = setInterval(() => {
      setAnalysisProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsAnalyzing(false)
          return 100
        }
        return prev + Math.random() * 10
      })
    }, 500)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm dark:bg-slate-900/80">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Brain className="h-8 w-8 text-blue-600" />
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                    ARQV Enhanced v3.0
                  </h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Análise de Mercado Ultra-Detalhada
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="text-green-600 border-green-600">
                <Shield className="w-3 h-3 mr-1" />
                100% Dados Reais
              </Badge>
              <Badge variant="outline" className="text-blue-600 border-blue-600">
                <Zap className="w-3 h-3 mr-1" />
                IA com Busca Ativa
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="config" className="flex items-center space-x-2">
              <Target className="w-4 h-4" />
              <span>Configuração</span>
            </TabsTrigger>
            <TabsTrigger value="collect" className="flex items-center space-x-2">
              <Database className="w-4 h-4" />
              <span>Coleta Massiva</span>
            </TabsTrigger>
            <TabsTrigger value="synthesis" className="flex items-center space-x-2">
              <Brain className="w-4 h-4" />
              <span>Síntese IA</span>
            </TabsTrigger>
            <TabsTrigger value="modules" className="flex items-center space-x-2">
              <FileText className="w-4 h-4" />
              <span>Módulos</span>
            </TabsTrigger>
          </TabsList>

          {/* Configuration Tab */}
          <TabsContent value="config" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Target className="w-5 h-5" />
                      <span>Configuração da Análise</span>
                    </CardTitle>
                    <CardDescription>
                      Defina os parâmetros para sua análise de mercado ultra-detalhada
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="segment">Segmento de Mercado</Label>
                        <Select onValueChange={(value) => handleInputChange("segment", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione o segmento" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="tecnologia">Tecnologia</SelectItem>
                            <SelectItem value="saude">Saúde</SelectItem>
                            <SelectItem value="ecommerce">E-commerce</SelectItem>
                            <SelectItem value="financas">Finanças</SelectItem>
                            <SelectItem value="educacao">Educação</SelectItem>
                            <SelectItem value="outros">Outros</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="product">Produto/Serviço</Label>
                        <Input
                          id="product"
                          placeholder="Nome do seu produto ou serviço"
                          value={formData.product}
                          onChange={(e) => handleInputChange("product", e.target.value)}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="price">Preço (R$)</Label>
                        <Input
                          id="price"
                          type="number"
                          placeholder="0,00"
                          value={formData.price}
                          onChange={(e) => handleInputChange("price", e.target.value)}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="revenue">Objetivo de Receita (R$)</Label>
                        <Input
                          id="revenue"
                          type="number"
                          placeholder="0,00"
                          value={formData.revenue}
                          onChange={(e) => handleInputChange("revenue", e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="targetAudience">Público-Alvo Detalhado</Label>
                        <Textarea
                          id="targetAudience"
                          placeholder="Descreva seu público-alvo em detalhes..."
                          className="mt-2"
                          value={formData.targetAudience}
                          onChange={(e) => handleInputChange("targetAudience", e.target.value)}
                        />
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="pains">Dores</Label>
                          <Textarea
                            id="pains"
                            placeholder="Quais problemas seu público enfrenta?"
                            className="mt-2"
                            value={formData.pains}
                            onChange={(e) => handleInputChange("pains", e.target.value)}
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="desires">Desejos</Label>
                          <Textarea
                            id="desires"
                            placeholder="O que seu público almeja alcançar?"
                            className="mt-2"
                            value={formData.desires}
                            onChange={(e) => handleInputChange("desires", e.target.value)}
                          />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="demographics">Características Demográficas</Label>
                          <Textarea
                            id="demographics"
                            placeholder="Idade, gênero, localização, renda, ocupação..."
                            className="mt-2"
                            value={formData.demographics}
                            onChange={(e) => handleInputChange("demographics", e.target.value)}
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="psychographics">Características Psicográficas</Label>
                          <Textarea
                            id="psychographics"
                            placeholder="Interesses, valores, estilo de vida, comportamentos..."
                            className="mt-2"
                            value={formData.psychographics}
                            onChange={(e) => handleInputChange("psychographics", e.target.value)}
                          />
                        </div>
                      </div>
                      
                      <div>
                        <Label htmlFor="context">Contexto Adicional</Label>
                        <Textarea
                          id="context"
                          placeholder="Informações adicionais relevantes..."
                          className="mt-2"
                          value={formData.context}
                          onChange={(e) => handleInputChange("context", e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="flex justify-end space-x-4">
                      <Button variant="outline">Salvar Configuração</Button>
                      <Button onClick={() => {
                        setActiveTab("collect")
                        startAnalysis("collect")
                      }}>
                        Iniciar Análise
                        <Rocket className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Recursos Disponíveis</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Coleta Massiva Real</span>
                      <Badge variant="secondary">Ativo</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">IA com Busca Ativa</span>
                      <Badge variant="secondary">Ativo</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Análise Preditiva</span>
                      <Badge variant="secondary">Ativo</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Geração de CPLs</span>
                      <Badge variant="secondary">Ativo</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Análise de Concorrência</span>
                      <Badge variant="secondary">Ativo</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Monitoramento Social</span>
                      <Badge variant="secondary">Ativo</Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Estatísticas do Sistema</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Análises Realizadas</span>
                      <span className="font-semibold">1,247</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Fontes de Dados</span>
                      <span className="font-semibold">15+</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Precisão da IA</span>
                      <span className="font-semibold">98.5%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Tempo Médio de Análise</span>
                      <span className="font-semibold">12 min</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Data Collection Tab */}
          <TabsContent value="collect" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Database className="w-5 h-5" />
                  <span>Coleta Massiva Real</span>
                </CardTitle>
                <CardDescription>
                  Coleta de dados em tempo real de múltiplas fontes para análise de mercado
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {isAnalyzing && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Progresso da Coleta</span>
                      <span className="text-sm text-muted-foreground">{Math.round(analysisProgress)}%</span>
                    </div>
                    <Progress value={analysisProgress} className="w-full" />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">
                          {Math.round(analysisProgress * 2.5)}
                        </div>
                        <div className="text-sm text-muted-foreground">Fontes Consultadas</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">
                          {Math.round(analysisProgress * 15)}
                        </div>
                        <div className="text-sm text-muted-foreground">Páginas Coletadas</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600">
                          {Math.round(analysisProgress * 50)}
                        </div>
                        <div className="text-sm text-muted-foreground">Dados Extraídos</div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <Card className="border-l-4 border-l-blue-500">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <Search className="w-4 h-4 text-blue-600" />
                        <span className="font-semibold">Google Search</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Busca avançada com Custom Search API
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-l-4 border-l-green-500">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <MessageSquare className="w-4 h-4 text-green-600" />
                        <span className="font-semibold">Redes Sociais</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        YouTube, Twitter, LinkedIn, Instagram
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-l-4 border-l-purple-500">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <Globe className="w-4 h-4 text-purple-600" />
                        <span className="font-semibold">Web Scraping</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Extração de conteúdo de sites relevantes
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-l-4 border-l-orange-500">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <Eye className="w-4 h-4 text-orange-600" />
                        <span className="font-semibold">Análise Visual</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Captura de screenshots e análise de imagens
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-l-4 border-l-red-500">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <TrendingUp className="w-4 h-4 text-red-600" />
                        <span className="font-semibold">Conteúdo Viral</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Identificação de tendências e conteúdo viral
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-l-4 border-l-cyan-500">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <BarChart3 className="w-4 h-4 text-cyan-600" />
                        <span className="font-semibold">Análise de Sentimento</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Processamento de linguagem natural e sentimentos
                      </p>
                    </CardContent>
                  </Card>
                </div>

                <div className="flex justify-end space-x-4">
                  <Button variant="outline">Pausar Coleta</Button>
                  <Button onClick={() => setActiveTab("synthesis")}>
                    Continuar para Síntese
                    <Brain className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* AI Synthesis Tab */}
          <TabsContent value="synthesis" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Brain className="w-5 h-5" />
                  <span>Síntese com IA Ativa</span>
                </CardTitle>
                <CardDescription>
                  Transformação de dados brutos em insights estratégicos com inteligência artificial
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {isAnalyzing && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Progresso da Síntese</span>
                      <span className="text-sm text-muted-foreground">{Math.round(analysisProgress)}%</span>
                    </div>
                    <Progress value={analysisProgress} className="w-full" />
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">
                          {Math.round(analysisProgress * 1.2)}
                        </div>
                        <div className="text-sm text-muted-foreground">Padrões Identificados</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">
                          {Math.round(analysisProgress * 0.8)}
                        </div>
                        <div className="text-sm text-muted-foreground">Tendências Mapeadas</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600">
                          {Math.round(analysisProgress * 2.5)}
                        </div>
                        <div className="text-sm text-muted-foreground">Insights Gerados</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-orange-600">
                          {Math.round(analysisProgress * 0.5)}
                        </div>
                        <div className="text-sm text-muted-foreground">Buscas Adicionais</div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Modelos de IA Utilizados</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="font-medium">Gemini 2.0 Flash</span>
                        </div>
                        <Badge variant="secondary">Primário</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span className="font-medium">Qwen 2.5 72B</span>
                        </div>
                        <Badge variant="outline">Fallback</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                          <span className="font-medium">Groq</span>
                        </div>
                        <Badge variant="outline">Backup</Badge>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Capacidades da IA</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <Lightbulb className="w-5 h-5 text-yellow-600" />
                        <div>
                          <div className="font-medium">Busca Ativa</div>
                          <div className="text-sm text-muted-foreground">
                            A IA busca informações adicionais quando necessário
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <BarChart3 className="w-5 h-5 text-blue-600" />
                        <div>
                          <div className="font-medium">Análise Preditiva</div>
                          <div className="text-sm text-muted-foreground">
                            Previsão de tendências e cenários futuros
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Users className="w-5 h-5 text-green-600" />
                        <div>
                          <div className="font-medium">Análise Comportamental</div>
                          <div className="text-sm text-muted-foreground">
                            Compreensão profunda do público-alvo
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Target className="w-5 h-5 text-red-600" />
                        <div>
                          <div className="font-medium">Geração de Insights</div>
                          <div className="text-sm text-muted-foreground">
                            Identificação de oportunidades estratégicas
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="flex justify-end space-x-4">
                  <Button variant="outline">Refinar Análise</Button>
                  <Button onClick={() => setActiveTab("modules")}>
                    Gerar Módulos
                    <FileText className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Modules Tab */}
          <TabsContent value="modules" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <FileText className="w-5 h-5" />
                      <span>Módulos de Análise Gerados</span>
                    </CardTitle>
                    <CardDescription>
                      Relatórios especializados e materiais prontos para uso
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Card className="border-l-4 border-l-blue-500">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg">Análise de Mercado</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground mb-4">
                            Visão completa do mercado, tendências e oportunidades
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-muted-foreground">25 páginas</span>
                            <Button size="sm" variant="outline">
                              Baixar PDF
                            </Button>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="border-l-4 border-l-green-500">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg">Perfil do Avatar</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground mb-4">
                            Análise detalhada do público-alvo e comportamentos
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-muted-foreground">18 páginas</span>
                            <Button size="sm" variant="outline">
                              Baixar PDF
                            </Button>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="border-l-4 border-l-purple-500">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg">Análise de Concorrência</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground mb-4">
                            Mapeamento competitivo e estratégias dos concorrentes
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-muted-foreground">22 páginas</span>
                            <Button size="sm" variant="outline">
                              Baixar PDF
                            </Button>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="border-l-4 border-l-orange-500">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg">CPLs Devastadores</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground mb-4">
                            Sequências de copywriting de alta conversão
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-muted-foreground">15 páginas</span>
                            <Button size="sm" variant="outline">
                              Baixar PDF
                            </Button>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="border-l-4 border-l-red-500">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg">Previsões e Cenários</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground mb-4">
                            Análise preditiva e modelagem de cenários futuros
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-muted-foreground">30 páginas</span>
                            <Button size="sm" variant="outline">
                              Baixar PDF
                            </Button>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="border-l-4 border-l-cyan-500">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg">Relatório Completo</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground mb-4">
                            Todos os módulos consolidados em um único relatório
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-muted-foreground">120+ páginas</span>
                            <Button size="sm" variant="outline">
                              Baixar PDF
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="flex justify-end space-x-4">
                      <Button variant="outline">Exportar Tudo</Button>
                      <Button>
                        Nova Análise
                        <Rocket className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Resumo da Análise</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm">Segmento:</span>
                        <span className="text-sm font-medium">Tecnologia</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Produto:</span>
                        <span className="text-sm font-medium">Software CRM</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Duração:</span>
                        <span className="text-sm font-medium">12 minutos</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Fontes:</span>
                        <span className="text-sm font-medium">287</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Precisão:</span>
                        <span className="text-sm font-medium">98.5%</span>
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t">
                      <div className="text-sm font-medium mb-2">Principais Insights:</div>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Mercado em crescimento de 15% ao ano</li>
                        <li>• Alta demanda por soluções mobile</li>
                        <li>• Concorrência fragmentada</li>
                        <li>• Oportunidade em integração com IA</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Próximos Passos</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <Button variant="outline" className="w-full justify-start">
                        <BarChart3 className="w-4 h-4 mr-2" />
                        Acompanhar Métricas
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Users className="w-4 h-4 mr-2" />
                        Refinar Avatar
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Target className="w-4 h-4 mr-2" />
                        Testar CPLs
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <TrendingUp className="w-4 h-4 mr-2" />
                        Monitorar Tendências
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}